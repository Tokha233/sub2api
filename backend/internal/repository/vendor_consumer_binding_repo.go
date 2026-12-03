package repository

import (
	"context"
	"database/sql"
	"errors"
	"github.com/Wei-Shaw/sub2api/internal/service"
)

func (r *vendorRepository) GetConsumerBinding(ctx context.Context, id int64) (*service.VendorConsumerBinding, error) {
	const query = `
  SELECT vendor_id, user_id, user_token_version, created_at, updated_at
  FROM vendor_consumer_bindings
  WHERE vendor_id = $1
 `
	var row service.VendorConsumerBinding
	err := r.db.QueryRowContext(ctx, query, id).Scan(&row.VendorID, &row.UserID, &row.UserTokenVersion, &row.CreatedAt, &row.UpdatedAt)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, nil
	}
	if err != nil {
		return nil, service.ErrVendorConsumerBindingUnavailable
	}
	return &row, nil
}
