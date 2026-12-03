package repository

import (
	"context"
	"database/sql"
	"encoding/json"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/model"
	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

func (r *vendorRepository) UpdateVendorInventoryAccount(ctx context.Context, vendorID, id int64, in *service.VendorAccountEditInput) (*model.VendorManagedAccount, error) {
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return nil, err
	}
	defer tx.Rollback()
	policy, err := lockVendorInventoryPolicy(ctx, tx, vendorID)
	if err != nil {
		return nil, err
	}
	current, err := scanVendorManagedAccount(tx.QueryRowContext(ctx, vendorManagedAccountQuery+" FOR UPDATE OF a,vab", vendorID, id))
	if err != nil {
		return nil, err
	}
	if err := in.Validate(policy); err != nil {
		return nil, err
	}
	if err := checkVendorInventoryGrants(ctx, tx, vendorID, in.GroupIDs, in.ProxyID, nil, in.CCTemplateID); err != nil {
		return nil, err
	}
	if in.CCTemplateID != nil && *in.CCTemplateID > 0 {
		return nil, infraerrors.New(501, "", "Supplier editing with this template is unavailable")
	}
	if err := lockLiveGroups(ctx, tx, in.GroupIDs); err != nil {
		return nil, err
	}

	if err := updateVendorAccountFields(ctx, tx, current, in); err != nil {
		return nil, err
	}
	if in.GroupIDs != nil {
		if _, err := tx.ExecContext(ctx, "DELETE FROM account_groups WHERE account_id=$1", id); err != nil {
			return nil, err
		}
		if _, err := tx.ExecContext(ctx, `INSERT INTO account_groups(account_id,group_id,priority)
            SELECT $1,g.id,g.priority FROM unnest($2::bigint[]) WITH ORDINALITY AS g(id,priority)`, id, pq.Array(in.GroupIDs)); err != nil {
			return nil, err
		}
	}
	view, err := scanVendorManagedAccount(tx.QueryRowContext(ctx, vendorManagedAccountQuery, vendorID, id))
	if err != nil {
		return nil, err
	}
	if _, err := tx.ExecContext(ctx, `INSERT INTO vendor_audit_logs(vendor_id,resource_type,action,resource_id,metadata)
        VALUES($1,'account','account.update',$2,jsonb_build_object('name',$3::text))`, vendorID, id, view.Name); err != nil {
		return nil, err
	}
	groups := mergeGroupIDs(current.GroupIDs, view.GroupIDs)
	if err := enqueueSchedulerOutbox(ctx, tx, service.SchedulerOutboxEventAccountChanged, &id, nil, buildSchedulerGroupPayload(groups)); err != nil {
		return nil, err
	}
	if err := tx.Commit(); err != nil {
		return nil, err
	}
	if r.snapshots != nil {
		r.snapshots.syncSchedulerAccountSnapshotDetached(ctx, id)
	}
	return view, nil
}

func updateVendorAccountFields(ctx context.Context, tx *sql.Tx, current *model.VendorManagedAccount, in *service.VendorAccountEditInput) error {
	var notes *string
	if in.Notes != nil {
		trimmed := strings.TrimSpace(*in.Notes)
		notes = &trimmed
	}
	// Resolve the full configuration under the account lock. The same merge as
	// the operator editor retains managed state only for the applicable identity.
	credentialPatch, err := json.Marshal(normalizeJSONMap(in.CredentialSettings))
	if err != nil {
		return err
	}
	var credentials, extra []byte
	if err := tx.QueryRowContext(ctx, `SELECT COALESCE(credentials,'{}'::jsonb) || $2::jsonb,COALESCE(extra,'{}'::jsonb)
        FROM accounts WHERE id=$1`, current.ID, string(credentialPatch)).Scan(&credentials, &extra); err != nil {
		return err
	}
	account := &service.Account{ID: current.ID, Platform: current.Platform, Type: current.Type, ProxyID: current.ProxyID}
	if in.ProxyID != nil {
		account.ProxyID = in.ProxyID
		if *in.ProxyID == 0 {
			account.ProxyID = nil
		}
	}
	if err := json.Unmarshal(credentials, &account.Credentials); err != nil {
		return err
	}
	if err := json.Unmarshal(extra, &account.Extra); err != nil {
		return err
	}
	for key, v := range in.Extra {
		account.Extra[key] = v
	}
	merged, err := lockAndMergeAccountProbeExtra(ctx, tx, account, service.AccountBillingSettingsUpdate{
		ProbeEnabled: in.ProbeEnabled, RateSyncEnabled: in.RateSyncEnabled})
	if err != nil {
		return err
	}
	extra, err = json.Marshal(merged)
	if err != nil {
		return err
	}
	_, err = tx.ExecContext(ctx, `UPDATE accounts SET
        name=COALESCE(NULLIF($2::text,''),name),
        notes=CASE WHEN $3::text IS NULL THEN notes ELSE NULLIF($3,'') END,
        concurrency=COALESCE($4,concurrency),priority=COALESCE($5,priority),rate_multiplier=COALESCE($6,rate_multiplier),
        load_factor=CASE WHEN $7::integer IS NULL THEN load_factor ELSE NULLIF($7,0) END,
        expires_at=CASE WHEN $8::bigint IS NULL THEN expires_at ELSE to_timestamp(NULLIF($8,0)::double precision) END,
        auto_pause_on_expired=COALESCE($9,auto_pause_on_expired),
        proxy_id=CASE WHEN $10::bigint IS NULL THEN proxy_id ELSE NULLIF($10,0) END,
        cc_template_id=CASE WHEN $11::bigint IS NULL THEN cc_template_id ELSE NULLIF($11,0) END,
        credentials=COALESCE(credentials,'{}'::jsonb) || $12::jsonb,extra=$13::jsonb,updated_at=clock_timestamp()
        WHERE id=$1`, current.ID, in.Name, notes, in.Concurrency, in.Priority, in.RateMultiplier, in.LoadFactor, in.ExpiresAt, in.AutoPauseOnExpired,
		in.ProxyID, in.CCTemplateID, string(credentialPatch), string(extra))
	return err
}
