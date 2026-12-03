package repository

import (
	"context"
	"database/sql"
	"log/slog"
	"strings"
	"time"

	entsql "entgo.io/ent/dialect/sql"
	"github.com/Wei-Shaw/sub2api/internal/pkg/pagination"
	"github.com/Wei-Shaw/sub2api/internal/pkg/timezone"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

func (r *accountRepository) PageWithAccountFilters(ctx context.Context, params pagination.PaginationParams, filters service.AccountListFilters) ([]service.Account, *pagination.PaginationResult, error) {
	orders := accountListOrder(params)
	if order := accountDirectoryLedgerOrder(params, time.Now()); order != nil {
		orders = []func(*entsql.Selector){order}
	}
	return r.pageAccountQuery(ctx, params, r.accountCanonicalFilterQuery(filters), orders)
}

// The ledger order is applied before OFFSET and LIMIT, so the page and its total
// use the same account filters. Ties follow account ID in the chosen direction.
func accountDirectoryLedgerOrder(params pagination.PaginationParams, now time.Time) func(*entsql.Selector) {
	const owner = `account_id = "accounts"."id"`
	fromUsage := " FROM usage_logs WHERE " + owner
	fromErrors := " FROM ops_error_logs WHERE " + owner + " AND created_at >= @start@ AND " + poolFailurePredicate
	var expression string
	start := now.Add(-24 * time.Hour)
	switch params.SortBy {
	case "today_cost", "total_cost":
		if params.SortBy == "today_cost" {
			start = timezone.StartOfDay(now)
			fromUsage += " AND created_at >= @start@"
		}
		expression = "SELECT COALESCE(SUM(" + usageLogAccountCostExpression("") + "),0)" + fromUsage
	case "limited_24h":
		expression = "SELECT COUNT(*)" + fromErrors + " AND COALESCE(upstream_status_code,status_code,0)=429"
	case "req_24h", "success":
		aggregate := "COUNT(*)"
		if params.SortBy == "success" {
			aggregate = "CASE WHEN COUNT(*)=0 THEN -1::double precision ELSE COUNT(*) FILTER (WHERE ok)::double precision/COUNT(*) END"
		}
		expression = "SELECT " + aggregate + " FROM (SELECT true AS ok" + fromUsage + " AND created_at >= @start@ UNION ALL SELECT false AS ok" + fromErrors + ") outcomes"
	default:
		return nil
	}
	return func(s *entsql.Selector) {
		descending := params.NormalizedSortOrder(pagination.SortOrderDesc) == pagination.SortOrderDesc
		s.OrderExpr(entsql.ExprFunc(func(b *entsql.Builder) {
			b.WriteString("(")
			for i, part := range strings.Split(expression, "@start@") {
				if i > 0 {
					b.Arg(start)
				}
				b.WriteString(part)
			}
			if descending {
				b.WriteString(") DESC NULLS LAST")
			} else {
				b.WriteString(") ASC NULLS LAST")
			}
		}))
		if descending {
			s.OrderBy(entsql.Desc(s.C("id")))
		} else {
			s.OrderBy(entsql.Asc(s.C("id")))
		}
	}
}

const directoryActivityQuery = `WITH successes AS (
    SELECT account_id, COUNT(*) n, COUNT(*) FILTER (WHERE created_at >= $4) rpm
    FROM usage_logs WHERE account_id=ANY($1) AND created_at >= $2 AND created_at < $3 GROUP BY account_id
), failures AS (
    SELECT account_id, COUNT(*) n, COUNT(*) FILTER (WHERE COALESCE(upstream_status_code,status_code,0)=429) limited,
        COUNT(*) FILTER (WHERE created_at >= $4) rpm
    FROM ops_error_logs WHERE account_id=ANY($1) AND created_at >= $2 AND created_at < $3 AND ` + poolFailurePredicate + ` GROUP BY account_id
)
SELECT a.id,a.created_by,v.id,COALESCE(v.username,''),COALESCE(u.username,''),
    COALESCE(s.n,0),COALESCE(f.n,0),COALESCE(f.limited,0),COALESCE(s.rpm,0)+COALESCE(f.rpm,0)
FROM accounts a
LEFT JOIN vendor_account_bindings b ON b.account_id=a.id
LEFT JOIN vendors v ON v.id=b.vendor_id
LEFT JOIN users u ON u.id=a.created_by
LEFT JOIN successes s ON s.account_id=a.id LEFT JOIN failures f ON f.account_id=a.id
WHERE a.id=ANY($1) AND a.deleted_at IS NULL`

func (r *accountRepository) AccountDirectoryDetails(ctx context.Context, ids []int64, now time.Time) map[int64]*service.AccountDirectoryDetails {
	details := make(map[int64]*service.AccountDirectoryDetails, len(ids))
	for _, id := range ids {
		details[id] = &service.AccountDirectoryDetails{}
	}
	if len(ids) == 0 {
		return details
	}
	bound := pq.Array(ids)
	err := readDirectoryRows(ctx, r.sql, directoryActivityQuery, []any{bound, now.Add(-24 * time.Hour), now, now.Truncate(time.Minute)}, func(rows *sql.Rows) error {
		var id, successes, failures int64
		var createdBy *int64
		meta := &service.AccountListMetadata{OwnerKnown: true}
		if err := rows.Scan(&id, &createdBy, &meta.VendorID, &meta.VendorUsername, &meta.CreatedByUsername, &successes, &failures, &meta.Limited24h, &meta.PersistedRPM); err != nil {
			return err
		}
		meta.Requests24h = successes + failures
		if meta.Requests24h > 0 {
			rate := float64(successes) * 100 / float64(meta.Requests24h)
			meta.SuccessRate24h = &rate
		}
		details[id].CreatedBy = createdBy
		details[id].AccountListMetadata = meta
		return nil
	})
	if err != nil {
		slog.WarnContext(ctx, "account directory activity unavailable", "error", err)
		for _, d := range details {
			d.AccountListMetadata = nil
		}
		// The creator remains part of the account record when optional reporting tables are unavailable.
		err = readDirectoryRows(ctx, r.sql, "SELECT id,created_by FROM accounts WHERE id=ANY($1) AND deleted_at IS NULL", []any{bound}, func(rows *sql.Rows) error {
			var id int64
			var creator *int64
			if err := rows.Scan(&id, &creator); err != nil {
				return err
			}
			details[id].CreatedBy = creator
			return nil
		})
		if err != nil {
			slog.WarnContext(ctx, "account directory creators unavailable", "error", err)
		}
	}
	zero := float64(0)
	for _, d := range details {
		d.TotalCost = &zero
		d.TotalCostIncludingZeroOutput = &zero
	}
	costs := "SELECT account_id,SUM(" + usageLogAccountCostExpression("") + "),SUM(" + usageLogInclusiveAccountCostExpression("") + ") FROM usage_logs WHERE account_id=ANY($1) GROUP BY account_id"
	err = readDirectoryRows(ctx, r.sql, costs, []any{bound}, func(rows *sql.Rows) error {
		var id int64
		var cost, inclusive float64
		if err := rows.Scan(&id, &cost, &inclusive); err != nil {
			return err
		}
		details[id].TotalCost = &cost
		details[id].TotalCostIncludingZeroOutput = &inclusive
		return nil
	})
	if err != nil {
		slog.WarnContext(ctx, "account directory costs unavailable", "error", err)
		for _, d := range details {
			d.TotalCost = nil
			d.TotalCostIncludingZeroOutput = nil
		}
	}
	return details
}

func readDirectoryRows(ctx context.Context, db sqlQueryer, query string, args []any, read func(*sql.Rows) error) error {
	rows, err := db.QueryContext(ctx, query, args...)
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		if err := read(rows); err != nil {
			return err
		}
	}
	return rows.Err()
}
