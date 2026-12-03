package repository

import (
	"context"
	"database/sql"
	"errors"

	dbent "github.com/Wei-Shaw/sub2api/ent"
	"github.com/Wei-Shaw/sub2api/internal/model"
	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

// The Ent transaction supplies both the account writer and the SQL queries.
// A policy row lock serializes concurrent creates at this vendor's inventory limits.
func (r *vendorRepository) CreateVendorInventoryAccount(ctx context.Context, vendorID int64, in *service.VendorAccountCreateInput) (*model.VendorManagedAccount, error) {
	if r.snapshots == nil {
		return nil, errors.New("account repository unavailable")
	}
	tx, err := r.snapshots.client.Tx(ctx)
	if err != nil {
		return nil, err
	}
	defer tx.Rollback()
	ctx = dbent.NewTxContext(ctx, tx)
	db := tx.Client()
	policy, err := lockVendorInventoryPolicy(ctx, db, vendorID)
	if err != nil {
		return nil, err
	}
	account, err := in.PrepareAccount(policy)
	if err != nil {
		return nil, err
	}
	total, pending, err := vendorInventoryCounts(ctx, db, vendorID, account, in)
	if err != nil {
		return nil, err
	}
	limits := vendorInventoryWritePolicy{vendorID: vendorID}
	if total >= policy.MaxAccounts {
		limits.capacityErr = infraerrors.Conflict("", "Vendor account limit reached")
	} else if policy.RequireAccountApproval && pending >= policy.MaxPendingAccounts {
		limits.capacityErr = infraerrors.Conflict("", "Vendor pending account limit reached")
	}
	options := service.AccountCreateOptions{VendorID: &vendorID, OverwriteExisting: in.OverwriteExisting, ReplaceOutboundProxy: in.ReplaceOutboundProxy}
	if err = r.snapshots.createInventoryAccount(ctx, account, account.GroupIDs, options, &limits); err != nil {
		return nil, err
	}
	review := "approved"
	if !account.Schedulable {
		review = "pending_review"
	}
	binding, err := db.ExecContext(ctx, `INSERT INTO vendor_account_metadata(vendor_id,account_id,review_status) VALUES($1,$2,$3)
		ON CONFLICT(account_id) DO UPDATE SET review_status=EXCLUDED.review_status,updated_at=now()
		WHERE vendor_account_metadata.vendor_id=EXCLUDED.vendor_id`, vendorID, account.ID, review)
	if err != nil {
		return nil, err
	}
	changed, err := binding.RowsAffected()
	if err != nil {
		return nil, err
	}
	if changed != 1 {
		return nil, infraerrors.Conflict("", "Account state does not allow this operation")
	}
	if _, err = db.ExecContext(ctx, `INSERT INTO vendor_audit_logs(vendor_id,resource_type,action,resource_id,metadata)
		VALUES($1,'account','account.create',$2,jsonb_build_object('platform',$3::text,'type',$4::text,'review_status',$5::text))`,
		vendorID, account.ID, account.Platform, account.Type, review); err != nil {
		return nil, err
	}
	row, err := vendorCreateRow(ctx, db, vendorManagedAccountQuery, vendorID, account.ID)
	if err != nil {
		return nil, err
	}
	view, err := scanVendorManagedAccount(row)
	row.Close()
	if err != nil {
		return nil, err
	}
	if !account.Overwritten {
		view.RateMultiplier = in.RateMultiplier
	}
	view.Overwritten = account.Overwritten
	view.RestoredFromArchive = account.RestoredFromArchive
	if err = tx.Commit(); err != nil {
		return nil, err
	}
	return view, nil
}

func vendorCreateRow(ctx context.Context, db sqlExecutor, query string, args ...any) (*sql.Rows, error) {
	rows, err := db.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	if rows.Next() {
		return rows, nil
	}
	err = rows.Err()
	rows.Close()
	if err == nil {
		err = sql.ErrNoRows
	}
	return nil, err
}

func vendorInventoryCounts(ctx context.Context, db sqlExecutor, vendorID int64, a *service.Account, in *service.VendorAccountCreateInput) (total, pending int, err error) {
	if err := checkVendorInventoryGrants(ctx, db, vendorID, a.GroupIDs, in.ProxyID, in.PolicyTemplateID, in.CCTemplateID); err != nil {
		return 0, 0, err
	}
	if (in.CCTemplateID != nil && *in.CCTemplateID > 0) || (in.PolicyTemplateID != nil && *in.PolicyTemplateID > 0) {
		return 0, 0, infraerrors.New(501, "", "Vendor creation with this template is unavailable")
	}
	row, err := vendorCreateRow(ctx, db, `SELECT count(*),count(*) FILTER (WHERE m.review_status='pending_review')
		FROM vendor_account_bindings b JOIN accounts a ON a.id=b.account_id AND a.deleted_at IS NULL
		LEFT JOIN vendor_account_metadata m ON m.account_id=a.id AND m.vendor_id=b.vendor_id WHERE b.vendor_id=$1`, vendorID)
	if err != nil {
		return 0, 0, err
	}
	defer row.Close()
	err = row.Scan(&total, &pending)
	return total, pending, err
}

// Updating a live supplier-owned row does not consume an additional slot.
// Review and operator holds remain authoritative across inventory edits.
type vendorInventoryWritePolicy struct {
	vendorID    int64
	capacityErr error
}

func (p *vendorInventoryWritePolicy) preserveReview(ctx context.Context, db sqlExecutor, current *dbent.Account, next *service.Account) error {
	row, err := vendorCreateRow(ctx, db, `SELECT review_status,COALESCE(suspension_source,'') FROM vendor_account_metadata
		WHERE account_id=$1 AND vendor_id=$2 FOR UPDATE`, current.ID, p.vendorID)
	review, hold := "approved", ""
	if err == nil {
		err = row.Scan(&review, &hold)
		row.Close()
	}
	if err != nil && !errors.Is(err, sql.ErrNoRows) {
		return err
	}
	return applyVendorReviewState(current, next, review, hold)
}

func applyVendorReviewState(current *dbent.Account, next *service.Account, review, hold string) error {
	if review == "pending_review" {
		next.Schedulable = false
	}
	if hold != "" || (review != "approved" && review != "pending_review") ||
		(current.DeletedAt == nil && (current.Status != service.StatusActive || (!current.Schedulable && review != "pending_review"))) {
		return infraerrors.Conflict("", "Account state does not allow this operation")
	}
	return nil
}

func checkVendorInventoryGrants(ctx context.Context, db sqlExecutor, vendorID int64, groupIDs []int64, proxyID, templateID, ccID *int64) error {
	// An empty group-grant catalog makes all assignable groups visible. Lock it
	// even in that case so a concurrent grant change cannot alter authorization
	// between validating the request and saving its account-group bindings.
	if len(groupIDs) > 0 {
		if _, err := db.ExecContext(ctx, "LOCK TABLE vendor_group_bindings IN SHARE MODE"); err != nil {
			return err
		}
	}
	if proxyID != nil && *proxyID > 0 {
		row, err := vendorCreateRow(ctx, db, "SELECT proxy_id FROM vendor_proxy_bindings WHERE vendor_id=$1 AND proxy_id=$2 FOR SHARE", vendorID, *proxyID)
		if errors.Is(err, sql.ErrNoRows) {
			return infraerrors.Forbidden("", "The selected resource is not assigned to the vendor")
		}
		if err != nil {
			return err
		}
		row.Close()
	}
	row, err := vendorCreateRow(ctx, db, `SELECT NOT EXISTS(SELECT 1 FROM unnest($2::bigint[]) requested(id)
		 WHERE requested.id>0 AND NOT EXISTS(SELECT 1 FROM groups g WHERE g.id=requested.id AND `+vendorAssignableGroupPredicate+` FOR SHARE OF g)),
		COALESCE($3::bigint,0)<=0 OR EXISTS(SELECT 1 FROM vendor_policy_template_bindings WHERE vendor_id=$1 AND policy_template_id=$3),
		COALESCE($4::bigint,0)<=0 OR EXISTS(SELECT 1 FROM vendor_cc_template_bindings WHERE vendor_id=$1 AND cc_template_id=$4)`,
		vendorID, pq.Array(groupIDs), templateID, ccID)
	if err != nil {
		return err
	}
	defer row.Close()
	var groups, policyTemplate, ccTemplate bool
	if err = row.Scan(&groups, &policyTemplate, &ccTemplate); err != nil {
		return err
	}
	if !groups || !policyTemplate || !ccTemplate {
		return infraerrors.Forbidden("", "The selected resource is not assigned to the vendor")
	}
	return nil
}

func lockVendorInventoryPolicy(ctx context.Context, db sqlExecutor, vendorID int64) (*model.VendorSelfServicePolicy, error) {
	if _, err := db.ExecContext(ctx, `INSERT INTO vendor_self_service_policies(vendor_id) VALUES($1) ON CONFLICT DO NOTHING`, vendorID); err != nil {
		return nil, err
	}
	row, err := vendorCreateRow(ctx, db, "SELECT "+vendorPolicyColumns+" FROM vendor_self_service_policies WHERE vendor_id=$1 AND EXISTS (SELECT 1 FROM vendors WHERE id=$1 AND lower(trim(status))='active' FOR SHARE) FOR NO KEY UPDATE", vendorID)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, infraerrors.Forbidden("", "Vendor account is not active")
	}
	if err != nil {
		return nil, err
	}
	policy, err := scanVendorPolicy(row)
	row.Close()
	if err != nil {
		return nil, err
	}
	return policy, nil
}
