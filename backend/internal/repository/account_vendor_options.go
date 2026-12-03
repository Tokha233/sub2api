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
