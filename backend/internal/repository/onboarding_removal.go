package repository

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"

	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
	"github.com/lib/pq"
)

func (r *onboardingReportRepository) DeleteQueueItems(ctx context.Context, vendorID *int64, ids []int64) error {
	const query = `DELETE FROM onboarding_queue_items WHERE id=ANY($1::bigint[]) AND ($2::bigint IS NULL OR vendor_id=$2)`
	return r.deleteOnboardingRecords(ctx, vendorID, query, pq.Array(ids), "onboarding.queue.delete", "onboarding_queue", nil, map[string]int{"count": len(ids)})
}

func (r *onboardingReportRepository) DeleteRule(ctx context.Context, vendorID *int64, id int64) error {
	const query = `DELETE FROM onboarding_rules WHERE id=$1 AND ($2::bigint IS NULL OR vendor_id=$2)`
	var resourceID *int64
	if id > 0 {
		resourceID = &id
	}
	return r.deleteOnboardingRecords(ctx, vendorID, query, id, "onboarding.rule.delete", "onboarding_rule", resourceID, map[string]int{})
}

// A successful vendor request is audited even when the requested rows are already gone.
func (r *onboardingReportRepository) deleteOnboardingRecords(ctx context.Context, vendorID *int64, query string, selection any, action, resourceType string, resourceID *int64, metadata map[string]int) error {
	if vendorID == nil {
		_, err := r.db.ExecContext(ctx, query, selection, nil)
		return err
	}
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	_, err = tx.ExecContext(ctx, `INSERT INTO vendor_self_service_policies(vendor_id)
 SELECT id FROM vendors WHERE id=$1 ON CONFLICT (vendor_id) DO NOTHING`, *vendorID)
	if err != nil {
		return err
	}
	var authorizedID int64
	err = tx.QueryRowContext(ctx, `SELECT v.id FROM vendors v JOIN vendor_self_service_policies p ON p.vendor_id=v.id
 WHERE v.id=$1 AND lower(trim(v.status))='active' AND (p.can_bulk_import OR p.can_create_accounts)
 FOR SHARE OF v,p`, *vendorID).Scan(&authorizedID)
	if errors.Is(err, sql.ErrNoRows) {
		return infraerrors.Forbidden("", "This operation is not enabled for the vendor")
	}
	if err != nil {
		return err
	}
	if _, err = tx.ExecContext(ctx, query, selection, authorizedID); err != nil {
		return err
	}
	data, err := json.Marshal(metadata)
	if err != nil {
		return err
	}
	_, err = tx.ExecContext(ctx, `INSERT INTO vendor_audit_logs(vendor_id,action,resource_type,resource_id,metadata)
 VALUES($1,$2,$3,$4,$5::jsonb)`, authorizedID, action, resourceType, resourceID, string(data))
	if err != nil {
		return err
	}
	return tx.Commit()
}
