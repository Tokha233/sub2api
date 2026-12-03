package repository

import (
	"context"
	"database/sql"
	"errors"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/timezone"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

type vendorRepository struct {
	db        *sql.DB
	snapshots *accountRepository
}

func (r *vendorRepository) GetByID(ctx context.Context, id int64) (*model.Vendor, error) {
	row := r.db.QueryRowContext(ctx, `
		SELECT id, username, email, status, password_hash, created_at, updated_at
		FROM vendors WHERE id = $1
	`, id)
	v := &model.Vendor{}
	err := row.Scan(&v.ID, &v.Username, &v.Email, &v.Status, &v.PasswordHash, &v.CreatedAt, &v.UpdatedAt)
	if err == sql.ErrNoRows {
		return nil, nil
	}
	return v, err
}

func (r *vendorRepository) GetByEmail(ctx context.Context, email string) (*model.Vendor, error) {
	rows, err := r.db.QueryContext(ctx, `
		SELECT id, username, email, status, password_hash, created_at, updated_at
		FROM vendors WHERE LOWER(TRIM(email)) = $1
		ORDER BY id ASC
		LIMIT 2
	`, strings.ToLower(strings.TrimSpace(email)))
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var found *model.Vendor
	for rows.Next() {
		v := &model.Vendor{}
		if err := rows.Scan(&v.ID, &v.Username, &v.Email, &v.Status, &v.PasswordHash, &v.CreatedAt, &v.UpdatedAt); err != nil {
			return nil, err
		}
		if found != nil {
			return nil, service.ErrVendorEmailAmbiguous
		}
		found = v
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	return found, nil
}

func (r *vendorRepository) Create(ctx context.Context, v *model.Vendor) error {
	err := r.db.QueryRowContext(ctx, `
		INSERT INTO vendors (username, email, status, password_hash, created_at, updated_at)
		VALUES ($1, $2, $3, $4, NOW(), NOW())
		RETURNING id, created_at, updated_at
	`, v.Username, v.Email, v.Status, v.PasswordHash).Scan(&v.ID, &v.CreatedAt, &v.UpdatedAt)
	if isVendorEmailUniqueViolation(err) {
		return service.ErrVendorEmailExists
	}
	return err
}

func (r *vendorRepository) Update(ctx context.Context, v *model.Vendor) error {
	v.UpdatedAt = time.Now()
	_, err := r.db.ExecContext(ctx, `
		UPDATE vendors SET username=$1, email=$2, status=$3, password_hash=$4, updated_at=$5
		WHERE id=$6
	`, v.Username, v.Email, v.Status, v.PasswordHash, v.UpdatedAt, v.ID)
	if isVendorEmailUniqueViolation(err) {
		return service.ErrVendorEmailExists
	}
	return err
}

func isVendorEmailUniqueViolation(err error) bool {
	if err == nil {
		return false
	}
	var pgErr *pq.Error
	if !errors.As(err, &pgErr) || pgErr.Code != "23505" {
		return false
	}
	return pgErr.Constraint == "vendors_canonical_email_unique"
}

func (r *vendorRepository) AssignProxy(ctx context.Context, vendorID, proxyID int64) error {
	_, err := r.db.ExecContext(ctx, `
		INSERT INTO vendor_proxy_bindings (vendor_id, proxy_id, created_at)
		VALUES ($1, $2, NOW())
		ON CONFLICT DO NOTHING
	`, vendorID, proxyID)
	return err
}

func (r *vendorRepository) UnassignProxy(ctx context.Context, vendorID, proxyID int64) error {
	_, err := r.db.ExecContext(ctx, `
		DELETE FROM vendor_proxy_bindings WHERE vendor_id=$1 AND proxy_id=$2
	`, vendorID, proxyID)
	return err
}

func (r *vendorRepository) GetVendorAccountSummaries(ctx context.Context, vendorID int64) ([]*model.VendorAccountSummary, error) {
	rows, err := r.db.QueryContext(ctx, `
		SELECT DISTINCT a.id, a.name, a.platform, a.type, a.status
		FROM vendor_account_bindings vab
		JOIN accounts a ON a.id = vab.account_id
		WHERE vab.vendor_id = $1
		  AND a.deleted_at IS NULL
		ORDER BY a.id ASC
	`, vendorID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := make([]*model.VendorAccountSummary, 0)
	for rows.Next() {
		item := &model.VendorAccountSummary{}
		if err := rows.Scan(&item.ID, &item.Name, &item.Platform, &item.Type, &item.Status); err != nil {
			return nil, err
		}
		out = append(out, item)
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	return out, nil
}

func (r *vendorRepository) GetVendorProxies(ctx context.Context, vendorID int64) ([]int64, error) {
	rows, err := r.db.QueryContext(ctx, `
		SELECT proxy_id FROM vendor_proxy_bindings WHERE vendor_id=$1 ORDER BY proxy_id ASC
	`, vendorID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var ids []int64
	for rows.Next() {
		var id int64
		if err := rows.Scan(&id); err != nil {
			return nil, err
		}
		ids = append(ids, id)
	}
	return ids, rows.Err()
}

func (r *vendorRepository) GetVendorAccountIDs(ctx context.Context, vendorID int64) ([]int64, error) {
	rows, err := r.db.QueryContext(ctx, `
		SELECT DISTINCT a.id
		FROM vendor_account_bindings vab
		JOIN accounts a ON a.id = vab.account_id
		WHERE vab.vendor_id = $1
		  AND a.deleted_at IS NULL
		ORDER BY a.id ASC
	`, vendorID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var ids []int64
	for rows.Next() {
		var id int64
		if err := rows.Scan(&id); err != nil {
			return nil, err
		}
		ids = append(ids, id)
	}
	return ids, rows.Err()
}

func (r *vendorRepository) List(ctx context.Context) ([]*model.VendorWithStats, error) {
	now := timezone.Now()
	today := timezone.StartOfDay(now)
	week := now.AddDate(0, 0, -7)
	month := now.AddDate(0, 0, -30)
	usageFilter := "TRUE"
	rows, err := r.db.QueryContext(ctx, `
		WITH account_stats AS (
			SELECT ba.vendor_id, COUNT(DISTINCT a.id) AS account_count
			FROM (
				SELECT DISTINCT vendor_id, account_id
				FROM vendor_account_bindings
			) ba
			JOIN accounts a ON a.id = ba.account_id AND a.deleted_at IS NULL
			GROUP BY ba.vendor_id
		), proxy_stats AS (
			SELECT vpb.vendor_id, COUNT(DISTINCT p.id) AS proxy_count
			FROM vendor_proxy_bindings vpb
			JOIN proxies p ON p.id = vpb.proxy_id AND p.deleted_at IS NULL
			GROUP BY vpb.vendor_id
		), usage_stats AS (
			SELECT
				vab.vendor_id,
				COALESCE(SUM(CASE WHEN ul.created_at >= $1 AND ul.created_at < $2 THEN `+usageLogBillableCostExpression("total_cost", "ul")+` ELSE 0 END), 0) AS today_usage,
				COALESCE(SUM(CASE WHEN ul.created_at >= $3 AND ul.created_at < $2 THEN `+usageLogBillableCostExpression("total_cost", "ul")+` ELSE 0 END), 0) AS usage_7d,
				COALESCE(SUM(CASE WHEN ul.created_at >= $4 AND ul.created_at < $2 THEN `+usageLogBillableCostExpression("total_cost", "ul")+` ELSE 0 END), 0) AS usage_30d,
				COALESCE(SUM(CASE WHEN ul.created_at >= $1 AND ul.created_at < $2 THEN COALESCE(ul.total_cost, 0) ELSE 0 END), 0) AS today_usage_including_zero_output,
				COALESCE(SUM(CASE WHEN ul.created_at >= $3 AND ul.created_at < $2 THEN COALESCE(ul.total_cost, 0) ELSE 0 END), 0) AS usage_7d_including_zero_output,
				COALESCE(SUM(CASE WHEN ul.created_at >= $4 AND ul.created_at < $2 THEN COALESCE(ul.total_cost, 0) ELSE 0 END), 0) AS usage_30d_including_zero_output
			FROM (
				SELECT DISTINCT vendor_id, account_id
				FROM vendor_account_bindings
			) vab
			JOIN accounts a ON a.id = vab.account_id AND a.deleted_at IS NULL
			JOIN usage_logs ul ON ul.account_id = a.id
				AND `+usageFilter+`
			GROUP BY vab.vendor_id
		)
		SELECT
			v.id, v.username, v.email, v.status, v.password_hash, v.created_at, v.updated_at,
			COALESCE(account_stats.account_count, 0) AS account_count,
			COALESCE(proxy_stats.proxy_count, 0) AS proxy_count,
			COALESCE(usage_stats.today_usage, 0) AS today_usage,
			COALESCE(usage_stats.usage_7d, 0) AS usage_7d,
			COALESCE(usage_stats.usage_30d, 0) AS usage_30d,
			COALESCE(usage_stats.today_usage_including_zero_output, 0) AS today_usage_including_zero_output,
			COALESCE(usage_stats.usage_7d_including_zero_output, 0) AS usage_7d_including_zero_output,
			COALESCE(usage_stats.usage_30d_including_zero_output, 0) AS usage_30d_including_zero_output
		FROM vendors v
		LEFT JOIN account_stats ON account_stats.vendor_id = v.id
		LEFT JOIN proxy_stats ON proxy_stats.vendor_id = v.id
		LEFT JOIN usage_stats ON usage_stats.vendor_id = v.id
		ORDER BY v.id ASC
	`, today, now, week, month)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var vendors []*model.VendorWithStats
	for rows.Next() {
		v := &model.VendorWithStats{}
		if err := rows.Scan(&v.ID, &v.Username, &v.Email, &v.Status, &v.PasswordHash, &v.CreatedAt, &v.UpdatedAt,
			&v.AccountCount, &v.ProxyCount, &v.TodayUsage, &v.Usage7d, &v.Usage30d, &v.TodayUsageIncludingZeroOutput,
			&v.Usage7dIncludingZeroOutput, &v.Usage30dIncludingZeroOutput); err != nil {
			return nil, err
		}
		vendors = append(vendors, v)
	}
	return vendors, rows.Err()
}

func (r *vendorRepository) Delete(ctx context.Context, id int64) error {
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if _, err := tx.ExecContext(ctx, "SELECT id FROM vendors WHERE id=$1 FOR UPDATE", id); err != nil {
		return err
	}
	for _, table := range []string{
		"vendor_policy_template_bindings", "vendor_cc_template_bindings", "vendor_group_bindings",
		"vendor_account_bindings", "vendor_proxy_bindings",
	} {
		if _, err := tx.ExecContext(ctx, "DELETE FROM "+table+" WHERE vendor_id=$1", id); err != nil {
			return err
		}
	}
	if _, err := tx.ExecContext(ctx, "DELETE FROM vendors WHERE id=$1", id); err != nil {
		return err
	}
	return tx.Commit()
}

func NewVendorRepository(db *sql.DB, accounts service.AccountRepository) service.VendorRepository {
	snapshots, _ := accounts.(*accountRepository)
	return &vendorRepository{db: db, snapshots: snapshots}
}

func (r *vendorRepository) GetVendorGrants(ctx context.Context, vendorID int64) (*model.VendorGrants, error) {
	grants := &model.VendorGrants{}
	for _, query := range []struct {
		sql    string
		target *[]int64
	}{
		{`SELECT COALESCE(array_agg(policy_template_id ORDER BY policy_template_id), '{}') FROM vendor_policy_template_bindings WHERE vendor_id=$1`, &grants.PolicyTemplateIDs},
		{`SELECT COALESCE(array_agg(cc_template_id ORDER BY cc_template_id), '{}') FROM vendor_cc_template_bindings WHERE vendor_id=$1`, &grants.CCTemplateIDs},
		{`SELECT COALESCE(array_agg(group_id ORDER BY group_id), '{}') FROM vendor_group_bindings WHERE vendor_id=$1`, &grants.GroupIDs},
		{`SELECT COALESCE(array_agg(proxy_id ORDER BY proxy_id), '{}') FROM vendor_proxy_bindings WHERE vendor_id=$1`, &grants.ProxyIDs},
	} {
		var ids pq.Int64Array
		if err := r.db.QueryRowContext(ctx, query.sql, vendorID).Scan(&ids); err != nil {
			return nil, err
		}
		*query.target = ids
	}
	return grants, nil
}

func normalizeGrantIDs(ids []int64) []int64 {
	seen := make(map[int64]struct{}, len(ids))
	out := make([]int64, 0, len(ids))
	for _, id := range ids {
		if id > 0 {
			if _, ok := seen[id]; !ok {
				seen[id] = struct{}{}
				out = append(out, id)
			}
		}
	}
	return out
}

func (r *vendorRepository) SetVendorGrants(ctx context.Context, vendorID int64, grants *model.VendorGrants) error {
	if grants == nil {
		grants = &model.VendorGrants{}
	}
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	for _, table := range []string{"vendor_policy_template_bindings", "vendor_cc_template_bindings", "vendor_group_bindings"} {
		if _, err := tx.ExecContext(ctx, "DELETE FROM "+table+" WHERE vendor_id=$1", vendorID); err != nil {
			return err
		}
	}
	for _, id := range normalizeGrantIDs(grants.PolicyTemplateIDs) {
		if _, err := tx.ExecContext(ctx, `INSERT INTO vendor_policy_template_bindings (vendor_id, policy_template_id) VALUES ($1,$2) ON CONFLICT DO NOTHING`, vendorID, id); err != nil {
			return err
		}
	}
	for _, id := range normalizeGrantIDs(grants.CCTemplateIDs) {
		if _, err := tx.ExecContext(ctx, `INSERT INTO vendor_cc_template_bindings (vendor_id, cc_template_id) VALUES ($1,$2) ON CONFLICT DO NOTHING`, vendorID, id); err != nil {
			return err
		}
	}
	for _, id := range normalizeGrantIDs(grants.GroupIDs) {
		if _, err := tx.ExecContext(ctx, `INSERT INTO vendor_group_bindings (vendor_id, group_id) VALUES ($1,$2) ON CONFLICT DO NOTHING`, vendorID, id); err != nil {
			return err
		}
	}
	return tx.Commit()
}
