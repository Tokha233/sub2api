package repository

import (
	"context"
	"database/sql"
	"errors"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
)

// Profile edits and password edits can arrive independently. Each updates only the columns it owns.
func (r *vendorRepository) UpdateVendorProfile(ctx context.Context, v *model.Vendor) error {
	err := r.db.QueryRowContext(ctx, `UPDATE vendors SET username=$2,email=$3,status=$4,updated_at=NOW()
		WHERE id=$1 RETURNING updated_at`, v.ID, v.Username, v.Email, v.Status).Scan(&v.UpdatedAt)
	if isVendorEmailUniqueViolation(err) {
		return service.ErrVendorEmailExists
	}
	if errors.Is(err, sql.ErrNoRows) {
		return service.ErrVendorNotFound
	}
	return err
}

func (r *vendorRepository) StoreVendorPasswordHash(ctx context.Context, id int64, hash string, expected *string) error {
	query := `UPDATE vendors SET password_hash=$2,updated_at=NOW() WHERE id=$1`
	params := []any{id, hash}
	if expected != nil {
		// The hash verified by the caller must still be current when the new hash is installed.
		query += " AND password_hash=$3"
		params = append(params, *expected)
	}
	res, err := r.db.ExecContext(ctx, query, params...)
	if err != nil {
		return err
	}
	n, err := res.RowsAffected()
	if err != nil {
		return err
	}
	if n == 0 {
		if expected != nil {
			return service.ErrVendorCurrentPassword
		}
		return service.ErrVendorNotFound
	}
	return nil
}
