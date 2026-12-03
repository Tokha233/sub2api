package repository

import (
	"context"

	"github.com/Wei-Shaw/sub2api/internal/service"
)

func (r *accountRepository) ListAccountVendors(ctx context.Context, includeInactive bool) ([]service.AccountVendorOption, error) {
	rows, err := r.sql.QueryContext(ctx, `SELECT id, username, email, status FROM vendors
  WHERE $1 OR LOWER(TRIM(status))='active' ORDER BY username ASC, id ASC`, includeInactive)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	items := make([]service.AccountVendorOption, 0)
	for rows.Next() {
		var item service.AccountVendorOption
		if err := rows.Scan(&item.ID, &item.Username, &item.Email, &item.Status); err != nil {
			return nil, err
		}
		items = append(items, item)
	}
	return items, rows.Err()
}

func (r *accountRepository) CreateAccountVendor(ctx context.Context, username, email string) (*service.AccountVendorOption, error) {
	rows, err := r.sql.QueryContext(ctx, `INSERT INTO vendors(username,email,status,password_hash)
    VALUES ($1,$2,'active','') ON CONFLICT DO NOTHING RETURNING id,username,email,status`, username, email)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	if !rows.Next() {
		if err := rows.Err(); err != nil {
			return nil, err
		}
		return nil, service.ErrAccountVendorAlreadyExists
	}
	var v service.AccountVendorOption
	if err := rows.Scan(&v.ID, &v.Username, &v.Email, &v.Status); err != nil {
		return nil, err
	}
	return &v, rows.Close()
}

func (r *accountRepository) SetAccountVendor(ctx context.Context, accountID, vendorID int64) error {
	result, err := r.sql.ExecContext(ctx, `INSERT INTO vendor_account_bindings(vendor_id,account_id)
    SELECT v.id,a.id FROM vendors v JOIN accounts a ON a.id=$2 AND a.deleted_at IS NULL
    WHERE v.id=$1 AND LOWER(TRIM(v.status))='active' FOR SHARE OF v,a
    ON CONFLICT (account_id) DO UPDATE SET vendor_id=EXCLUDED.vendor_id,
    created_at=CASE WHEN vendor_account_bindings.vendor_id=EXCLUDED.vendor_id THEN vendor_account_bindings.created_at ELSE NOW() END`, vendorID, accountID)
	if err != nil {
		return err
	}
	count, err := result.RowsAffected()
	if err == nil && count == 0 {
		return service.ErrAccountVendorNotFound
	}
	return err
}

func (r *accountRepository) ClearAccountVendor(ctx context.Context, accountID int64) error {
	_, err := r.sql.ExecContext(ctx, "DELETE FROM vendor_account_bindings WHERE account_id=$1", accountID)
	return err
}
