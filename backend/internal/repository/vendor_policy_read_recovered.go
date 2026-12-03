package repository

import (
	"context"
	"database/sql"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/lib/pq"
)

func (r *vendorRepository) GetVendorSelfServicePolicy(ctx context.Context, id int64) (*model.VendorSelfServicePolicy, error) {
	if _, err := r.db.ExecContext(ctx, `INSERT INTO vendor_self_service_policies (vendor_id)
			SELECT id FROM vendors WHERE id=$1
			ON CONFLICT (vendor_id) DO NOTHING`, id); err != nil {
		return nil, err
	}
	return scanVendorPolicy(r.db.QueryRowContext(ctx, "SELECT "+vendorPolicyColumns+" FROM vendor_self_service_policies WHERE vendor_id=$1", id))
}

const vendorPolicyColumns = `vendor_id, can_create_accounts, can_bulk_import,
		can_update_credentials, can_reauthorize_oauth, can_test_accounts, can_pause_accounts,
		can_request_retire, can_manage_proxies, can_manage_groups, can_manage_policy_templates,
		can_manage_cc_templates, can_view_account_stats, can_schedule_account_tests,
		can_duplicate_accounts, can_refresh_oauth_tokens, can_recover_account_state,
		can_reset_account_quota, can_set_account_privacy, can_create_spark_shadows,
		allowed_platforms, allowed_account_types,
		max_accounts, max_proxies, max_groups, max_policy_templates, max_cc_templates,
		max_pending_accounts, max_concurrency_per_account, max_priority,
		max_bulk_import, require_account_approval, created_at, updated_at`

func scanVendorPolicy(row *sql.Row) (*model.VendorSelfServicePolicy, error) {
	var v model.VendorSelfServicePolicy
	if err := row.Scan(
		&v.VendorID, &v.CanCreateAccounts, &v.CanBulkImport,
		&v.CanUpdateCredentials, &v.CanReauthorizeOAuth, &v.CanTestAccounts,
		&v.CanPauseAccounts, &v.CanRequestRetire, &v.CanManageProxies,
		&v.CanManageGroups, &v.CanManagePolicyTemplates, &v.CanManageCCTemplates,
		&v.CanViewAccountStats, &v.CanScheduleAccountTests, &v.CanDuplicateAccounts,
		&v.CanRefreshOAuthTokens, &v.CanRecoverAccountState, &v.CanResetAccountQuota,
		&v.CanSetAccountPrivacy, &v.CanCreateSparkShadows, pq.Array(&v.AllowedPlatforms),
		pq.Array(&v.AllowedAccountTypes), &v.MaxAccounts, &v.MaxProxies,
		&v.MaxGroups, &v.MaxPolicyTemplates, &v.MaxCCTemplates,
		&v.MaxPendingAccounts, &v.MaxConcurrencyPerAccount, &v.MaxPriority,
		&v.MaxBulkImport, &v.RequireAccountApproval, &v.CreatedAt,
		&v.UpdatedAt,
	); err != nil {
		return nil, err
	}
	return &v, nil
}

// Older clients omit the eight capabilities added after the original policy editor.
// Preserve those columns in the UPDATE so simultaneous edits cannot restore a stale value.
func (r *vendorRepository) UpdateVendorSelfServicePolicy(ctx context.Context, id int64, v *model.VendorSelfServicePolicy, supplied map[string]bool) (*model.VendorSelfServicePolicy, error) {
	optional := func(name string, value bool) any {
		if supplied[name] {
			return value
		}
		return nil
	}
	return scanVendorPolicy(r.db.QueryRowContext(ctx, `UPDATE vendor_self_service_policies SET
  can_create_accounts=$2,
  can_bulk_import=$3,
  can_update_credentials=$4,
  can_reauthorize_oauth=$5,
  can_test_accounts=$6,
  can_pause_accounts=$7,
  can_request_retire=$8,
  can_manage_proxies=$9,
  can_manage_groups=$10,
  can_manage_policy_templates=$11,
  can_manage_cc_templates=$12,
  can_view_account_stats=COALESCE($13,can_view_account_stats),
  can_schedule_account_tests=COALESCE($14,can_schedule_account_tests),
  can_duplicate_accounts=COALESCE($15,can_duplicate_accounts),
  can_refresh_oauth_tokens=COALESCE($16,can_refresh_oauth_tokens),
  can_recover_account_state=COALESCE($17,can_recover_account_state),
  can_reset_account_quota=COALESCE($18,can_reset_account_quota),
  can_set_account_privacy=COALESCE($19,can_set_account_privacy),
  can_create_spark_shadows=COALESCE($20,can_create_spark_shadows),
  allowed_platforms=$21,
  allowed_account_types=$22,
  max_accounts=$23,
  max_proxies=$24,
  max_groups=$25,
  max_policy_templates=$26,
  max_cc_templates=$27,
  max_pending_accounts=$28,
  max_concurrency_per_account=$29,
  max_priority=$30,
  max_bulk_import=$31,
  require_account_approval=$32,
  updated_at=NOW() WHERE vendor_id=$1 RETURNING `+vendorPolicyColumns,
		id, v.CanCreateAccounts,
		v.CanBulkImport, v.CanUpdateCredentials,
		v.CanReauthorizeOAuth, v.CanTestAccounts,
		v.CanPauseAccounts, v.CanRequestRetire,
		v.CanManageProxies, v.CanManageGroups,
		v.CanManagePolicyTemplates, v.CanManageCCTemplates,
		optional("can_view_account_stats", v.CanViewAccountStats), optional("can_schedule_account_tests", v.CanScheduleAccountTests),
		optional("can_duplicate_accounts", v.CanDuplicateAccounts), optional("can_refresh_oauth_tokens", v.CanRefreshOAuthTokens),
		optional("can_recover_account_state", v.CanRecoverAccountState), optional("can_reset_account_quota", v.CanResetAccountQuota),
		optional("can_set_account_privacy", v.CanSetAccountPrivacy), optional("can_create_spark_shadows", v.CanCreateSparkShadows),
		pq.Array(v.AllowedPlatforms), pq.Array(v.AllowedAccountTypes),
		v.MaxAccounts, v.MaxProxies,
		v.MaxGroups, v.MaxPolicyTemplates,
		v.MaxCCTemplates, v.MaxPendingAccounts,
		v.MaxConcurrencyPerAccount, v.MaxPriority,
		v.MaxBulkImport, v.RequireAccountApproval,
	))
}
