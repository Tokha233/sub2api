package repository

import (
	"context"
	"database/sql"
	"fmt"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"strings"
	"time"
)

func NewAccountLifecycleRepository(db *sql.DB) service.AccountLifecycleRepository {
	return &accountLifecycleRepository{db: db}
}

func (r *accountLifecycleRepository) GetLifecycleStats(ctx context.Context, from, to any) (*service.AccountLifecycleStats, error) {
	start, ok := from.(time.Time)
	if !ok {
		return nil, fmt.Errorf("invalid lifecycle start")
	}
	end, ok := to.(time.Time)
	if !ok {
		return nil, fmt.Errorf("invalid lifecycle end")
	}
	return r.GetLifecycleStatsWithFilters(ctx, start, end, service.AccountLifecycleFilters{})
}

func (r *accountLifecycleRepository) GetLifecycleStatsWithFilters(ctx context.Context, start, end time.Time, filter service.AccountLifecycleFilters) (*service.AccountLifecycleStats, error) {
	rows, err := queryAccountLifecycleAnalyticsRows(ctx, r.db, start, end, filter)
	if err != nil {
		return nil, err
	}
	stats := service.BuildAccountLifecycleAnalytics(rows, end, time.Now().UTC(), filter.CostMode)
	return &stats, nil
}

const lifecycleQuery = `WITH account_usage AS (
				SELECT
					u.account_id,
					COALESCE(SUM(CASE WHEN NOT (
	        COALESCE(NULLIF(TRIM(u.billing_mode), ''), 'token') = 'token'
	        AND COALESCE(u.output_tokens, 0) <= 0
	        AND COALESCE(u.image_count, 0) <= 0
	        AND COALESCE(u.video_count, 0) <= 0
	        AND COALESCE(u.image_input_tokens, 0) <= 0
	        AND COALESCE(u.image_output_tokens, 0) <= 0
	    ) THEN COALESCE(COALESCE(u.account_stats_cost, u.total_cost) * COALESCE(u.account_rate_multiplier, 1), 0) ELSE 0 END), 0) AS account_cost,
					COALESCE(SUM(COALESCE(u.account_stats_cost, u.total_cost) * COALESCE(u.account_rate_multiplier, 1)), 0) AS account_cost_inclusive
				FROM usage_logs u
				WHERE TRUE AND u.created_at >= $1 AND u.created_at < $2
				GROUP BY u.account_id
			), account_base AS (
				SELECT
					a.id AS account_id,
					a.name AS account_name,
					a.platform,
					a.type AS account_type,
					a.status,
					a.created_at,
					a.updated_at,
					a.rate_limited_at,
					a.rate_limit_reset_at,
					COALESCE(au.account_cost, 0) AS account_cost,
					COALESCE(au.account_cost_inclusive, 0) AS account_cost_inclusive,
					owner.vendor_id,
					COALESCE(v.username, '') AS vendor_name
				FROM accounts a
				LEFT JOIN account_usage au ON au.account_id = a.id
				LEFT JOIN LATERAL (
					SELECT vab.vendor_id
					FROM vendor_account_bindings vab
					WHERE vab.account_id = a.id
					ORDER BY vab.vendor_id
					LIMIT 1
				) owner ON TRUE
				LEFT JOIN vendors v ON v.id = owner.vendor_id
				WHERE a.deleted_at IS NULL AND a.created_at >= $1 AND a.created_at < $2%s
			)
			SELECT
				ab.account_id, ab.account_name, ab.platform, ab.account_type, ab.status,
				ab.created_at, ab.updated_at, ab.rate_limited_at, ab.rate_limit_reset_at,
				ab.account_cost, ab.account_cost_inclusive, ab.vendor_id, ab.vendor_name,
				g.id AS group_id, g.name AS group_name
			FROM account_base ab
			LEFT JOIN account_groups ag ON ag.account_id = ab.account_id
			LEFT JOIN groups g ON g.id = ag.group_id AND g.deleted_at IS NULL
			ORDER BY ab.account_id, g.id`

func queryAccountLifecycleAnalyticsRows(ctx context.Context, db *sql.DB, start, end time.Time, f service.AccountLifecycleFilters) ([]service.AccountLifecycleAnalyticsRow, error) {
	query := lifecycleQuery
	args := []any{start, end}
	if start.IsZero() && end.IsZero() {
		query = strings.Replace(query, " AND u.created_at >= $1 AND u.created_at < $2", "", 1)
		query = strings.Replace(query, " AND a.created_at >= $1 AND a.created_at < $2", "", 1)
		args = nil
	}
	var conditions strings.Builder
	add := func(clause string, value any) {
		args = append(args, value)
		conditions.WriteString(" AND ")
		conditions.WriteString(strings.ReplaceAll(clause, "@arg", fmt.Sprintf("$%d", len(args))))
	}
	if f.Platform != "" {
		add("a.platform = @arg", f.Platform)
	}
	if f.Type != "" {
		add("a.type = @arg", f.Type)
	}
	if f.Status != "" {
		add("a.status = @arg", f.Status)
	}
	if f.Search != "" {
		add("(a.name ILIKE @arg OR CAST(a.id AS TEXT) ILIKE @arg OR EXISTS (SELECT 1 FROM vendors search_vendor JOIN vendor_account_bindings search_binding ON search_binding.vendor_id = search_vendor.id WHERE search_binding.account_id = a.id AND search_vendor.username ILIKE @arg))", "%"+f.Search+"%")
	}
	if f.GroupID > 0 {
		add("EXISTS (SELECT 1 FROM account_groups filter_ag WHERE filter_ag.account_id = a.id AND filter_ag.group_id = @arg)", f.GroupID)
	}
	if f.VendorID > 0 {
		add("EXISTS (SELECT 1 FROM vendor_account_bindings scope_vendor WHERE scope_vendor.account_id = a.id AND scope_vendor.vendor_id = @arg)", f.VendorID)
	}
	costColumn := "au.account_cost"
	if f.CostMode == "inclusive" {
		costColumn = "au.account_cost_inclusive"
	}
	if f.MinCost != nil {
		add("COALESCE("+costColumn+", 0) >= @arg", *f.MinCost)
	}
	if f.MaxCost != nil {
		add("COALESCE("+costColumn+", 0) <= @arg", *f.MaxCost)
	}
	items, err := db.QueryContext(ctx, fmt.Sprintf(query, conditions.String()), args...)
	if err != nil {
		return nil, err
	}
	defer items.Close()
	var result []service.AccountLifecycleAnalyticsRow
	for items.Next() {
		var row service.AccountLifecycleAnalyticsRow
		var groupID sql.NullInt64
		var groupName sql.NullString
		if err := items.Scan(&row.ID, &row.Name, &row.Platform, &row.Type, &row.Status, &row.CreatedAt, &row.UpdatedAt, &row.RateLimitedAt, &row.RateLimitResetAt, &row.AccountCost, &row.AccountCostIncludingZeroOutput, &row.VendorID, &row.VendorName, &groupID, &groupName); err != nil {
			return nil, err
		}
		if len(result) == 0 || result[len(result)-1].ID != row.ID {
			result = append(result, row)
		}
		if groupID.Valid {
			entry := &result[len(result)-1]
			entry.Groups = append(entry.Groups, service.AccountLifecycleGroupRef{ID: groupID.Int64, Name: groupName.String})
		}
	}
	return result, items.Err()
}
