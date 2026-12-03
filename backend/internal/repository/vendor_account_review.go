package repository

import (
	"context"
	"database/sql"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/logger"
	"github.com/Wei-Shaw/sub2api/internal/service"
)

func (r *vendorRepository) ChangeVendorAccountState(ctx context.Context, vendorID, accountID int64, action service.VendorAccountAction) (*model.VendorManagedAccount, error) {
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return nil, err
	}
	defer tx.Rollback()
	// Serialize ownership changes and review decisions before evaluating the transition.
	var locked int64
	err = tx.QueryRowContext(ctx, `SELECT a.id FROM accounts a JOIN vendor_account_bindings b ON b.account_id=a.id
  WHERE a.id=$1 AND b.vendor_id=$2 AND a.deleted_at IS NULL FOR UPDATE OF a,b`, accountID, vendorID).Scan(&locked)
	if err != nil {
		return nil, err
	}
	account, err := scanVendorManagedAccount(tx.QueryRowContext(ctx, vendorManagedAccountQuery, vendorID, accountID))
	if err != nil {
		return nil, err
	}
	if err = service.ApplyVendorAccountAction(account, action, time.Now().UTC()); err != nil {
		return nil, err
	}
	err = tx.QueryRowContext(ctx, `UPDATE accounts SET schedulable=$2,updated_at=NOW() WHERE id=$1 RETURNING updated_at`, accountID, account.Schedulable).Scan(&account.UpdatedAt)
	if err != nil {
		return nil, err
	}
	// The deployed response retains the previous suspension source on retirement.
	// Follow-up reads use the vendor as the recorded source and the persisted timestamp.
	source := account.SuspensionSource
	var retiredAt *time.Time
	if action == service.VendorRetire {
		vendorSource := "vendor"
		source = &vendorSource
		retiredAt = account.RetiredAt
	}
	result, err := tx.ExecContext(ctx, `INSERT INTO vendor_account_metadata(account_id,vendor_id,review_status,suspension_source,retired_at)
  VALUES ($1,$2,$3,$4,$5)
  ON CONFLICT(account_id) DO UPDATE SET review_status=EXCLUDED.review_status,suspension_source=EXCLUDED.suspension_source,
  retired_at=EXCLUDED.retired_at,updated_at=NOW() WHERE vendor_account_metadata.vendor_id=EXCLUDED.vendor_id`,
		accountID, vendorID, account.ReviewStatus, source, retiredAt)
	if err != nil {
		return nil, err
	}
	count, err := result.RowsAffected()
	if err != nil {
		return nil, err
	}
	if count != 1 {
		return nil, sql.ErrNoRows
	}
	// Keep the scheduling event atomic with the state on a healthy database.
	// The original still applies a review while the scheduler outbox is under maintenance.
	if _, err = tx.ExecContext(ctx, "SAVEPOINT review_outbox"); err != nil {
		return nil, err
	}
	if err = enqueueSchedulerOutbox(ctx, tx, service.SchedulerOutboxEventAccountChanged, &accountID, nil, nil); err != nil {
		logger.LegacyPrintf("repository.vendor", "scheduler update for account %d: %v", accountID, err)
		if _, err = tx.ExecContext(ctx, "ROLLBACK TO SAVEPOINT review_outbox"); err != nil {
			return nil, err
		}
	}
	if err = tx.Commit(); err != nil {
		return nil, err
	}
	if !account.Schedulable && r.snapshots != nil {
		r.snapshots.syncSchedulerAccountSnapshotDetached(ctx, accountID)
	}
	if err = r.RecordVendorAudit(ctx, vendorID, string(action), "account", accountID, map[string]any{}); err != nil {
		return nil, err
	}
	if action == service.VendorRetire {
		now := time.Now().UTC()
		account.RetiredAt = &now
	}
	return account, nil
}
