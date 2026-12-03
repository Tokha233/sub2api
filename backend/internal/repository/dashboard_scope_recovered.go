package repository

import (
	"context"
	"github.com/Wei-Shaw/sub2api/internal/pkg/usagestats"
)

func (r *usageLogRepository) GetDashboardScopeOptions(ctx context.Context, vendorID int64) (*usagestats.DashboardScopeOptions, error) {
	result := &usagestats.DashboardScopeOptions{Admins: []usagestats.DashboardAdminScopeOption{}, Vendors: []usagestats.DashboardScopeOption{}, Accounts: []usagestats.DashboardScopeOption{}}
	rows, err := r.sql.QueryContext(ctx, `SELECT
				id,
				COALESCE(TRIM(username), '') AS username,
				TRIM(email) AS email,
				CASE
					WHEN COALESCE(TRIM(username), '') = '' THEN TRIM(email)
					ELSE TRIM(username) || ' (' || TRIM(email) || ')'
				END AS name
			FROM users WHERE role = $1 AND deleted_at IS NULL ORDER BY id ASC`, "admin")
	if err != nil {
		return nil, err
	}
	for rows.Next() {
		var a usagestats.DashboardAdminScopeOption
		if err := rows.Scan(&a.ID, &a.Username, &a.Email, &a.Name); err != nil {
			rows.Close()
			return nil, err
		}
		result.Admins = append(result.Admins, a)
	}
	rows.Close()
	if err := rows.Err(); err != nil {
		return nil, err
	}
	readOptions := func(dst *[]usagestats.DashboardScopeOption, query string, args ...any) error {
		rows, err := r.sql.QueryContext(ctx, query, args...)
		if err != nil {
			return err
		}
		defer rows.Close()
		for rows.Next() {
			var v usagestats.DashboardScopeOption
			if err := rows.Scan(&v.ID, &v.Name); err != nil {
				return err
			}
			*dst = append(*dst, v)
		}
		return rows.Err()
	}
	if err := readOptions(&result.Vendors, `SELECT id, username AS name FROM vendors ORDER BY id ASC`); err != nil {
		return nil, err
	}
	if vendorID > 0 {
		err = readOptions(&result.Accounts, `SELECT a.id, a.name
				FROM vendor_account_bindings vab JOIN accounts a ON a.id = vab.account_id
				WHERE vab.vendor_id = $1 AND a.deleted_at IS NULL ORDER BY a.id ASC`, vendorID)
	} else {
		err = readOptions(&result.Accounts, `SELECT a.id, a.name
			FROM accounts a
			WHERE a.deleted_at IS NULL ORDER BY a.id ASC`)
	}
	if err != nil {
		return nil, err
	}
	return result, nil
}
