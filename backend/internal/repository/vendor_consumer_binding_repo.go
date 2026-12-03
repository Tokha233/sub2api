package repository

import (
	"context"
	"database/sql"
	"errors"

	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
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

func (r *vendorRepository) withActiveConsumerVendor(ctx context.Context, id int64, change func(*sql.Tx) error) error {
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return service.ErrVendorConsumerBindingUnavailable
	}
	defer func() { _ = tx.Rollback() }()
	var status string
	err = tx.QueryRowContext(ctx, "SELECT status FROM vendors WHERE id=$1 FOR UPDATE", id).Scan(&status)
	if errors.Is(err, sql.ErrNoRows) || (err == nil && status != service.StatusActive) {
		return service.ErrVendorConsumerBindingForbidden
	}
	if err != nil {
		return service.ErrVendorConsumerBindingUnavailable
	}
	if err := change(tx); err != nil {
		return err
	}
	if err := tx.Commit(); err != nil {
		return service.ErrVendorConsumerBindingUnavailable
	}
	return nil
}

func (r *vendorRepository) BindConsumer(ctx context.Context, vendorID, userID, version int64) error {
	return r.withActiveConsumerVendor(ctx, vendorID, func(tx *sql.Tx) error {
		var user service.User
		err := tx.QueryRowContext(ctx, "SELECT email,password_hash,role,status FROM users WHERE id=$1 AND deleted_at IS NULL FOR UPDATE", userID).
			Scan(&user.Email, &user.PasswordHash, &user.Role, &user.Status)
		if errors.Is(err, sql.ErrNoRows) || (err == nil && !user.MatchesConsumerProof(version)) {
			return service.ErrVendorConsumerBindingForbidden
		}
		if err != nil {
			return service.ErrVendorConsumerBindingUnavailable
		}
		result, err := tx.ExecContext(ctx, `INSERT INTO vendor_consumer_bindings(vendor_id,user_id,user_token_version) VALUES ($1,$2,$3)
			ON CONFLICT(vendor_id) DO UPDATE SET user_token_version=EXCLUDED.user_token_version,updated_at=NOW()
			WHERE vendor_consumer_bindings.user_id=EXCLUDED.user_id`, vendorID, userID, version)
		var pgErr *pq.Error
		if errors.As(err, &pgErr) && pgErr.Code == "23505" {
			return service.ErrVendorConsumerBindingConflict
		}
		if err != nil {
			return service.ErrVendorConsumerBindingUnavailable
		}
		n, err := result.RowsAffected()
		if err != nil {
			return service.ErrVendorConsumerBindingUnavailable
		}
		if n == 0 {
			return service.ErrVendorConsumerBindingConflict
		}
		return nil
	})
}

func (r *vendorRepository) UnbindConsumer(ctx context.Context, vendorID, userID int64) error {
	return r.withActiveConsumerVendor(ctx, vendorID, func(tx *sql.Tx) error {
		var current int64
		err := tx.QueryRowContext(ctx, "SELECT user_id FROM vendor_consumer_bindings WHERE vendor_id=$1 FOR UPDATE", vendorID).Scan(&current)
		if errors.Is(err, sql.ErrNoRows) {
			return nil
		}
		if err != nil {
			return service.ErrVendorConsumerBindingUnavailable
		}
		if current != userID {
			return service.ErrVendorConsumerBindingConflict
		}
		if _, err := tx.ExecContext(ctx, "DELETE FROM vendor_consumer_bindings WHERE vendor_id=$1 AND user_id=$2", vendorID, userID); err != nil {
			return service.ErrVendorConsumerBindingUnavailable
		}
		return nil
	})
}
