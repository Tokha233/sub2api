package repository

import (
	"context"
	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/lib/pq"
)

func (r *vendorRepository) GetVendorSelfServicePolicy(ctx context.Context, id int64) (*model.VendorSelfServicePolicy, error) {
	if _, err := r.db.ExecContext(ctx, `INSERT INTO vendor_self_service_policies (vendor_id)
			SELECT id FROM vendors WHERE id=$1
			ON CONFLICT (vendor_id) DO NOTHING`, id); err != nil {
		return nil, err
	}
	var v model.VendorSelfServicePolicy
	if err := r.db.QueryRowContext(ctx, `SELECT vendor_id, can_create_accounts, can_bulk_import,
		can_update_credentials, can_reauthorize_oauth, can_test_accounts, can_pause_accounts,
		can_request_retire, can_manage_proxies, can_manage_groups, can_manage_policy_templates,
		can_manage_cc_templates, can_view_account_stats, can_schedule_account_tests,
		can_duplicate_accounts, can_refresh_oauth_tokens, can_recover_account_state,
		can_reset_account_quota, can_set_account_privacy, can_create_spark_shadows,
		allowed_platforms, allowed_account_types,
		max_accounts, max_proxies, max_groups, max_policy_templates, max_cc_templates,
		max_pending_accounts, max_concurrency_per_account, max_priority,
		max_bulk_import, require_account_approval, created_at, updated_at
			FROM vendor_self_service_policies
			WHERE vendor_id=$1`, id).Scan(&v.VendorID, &v.CanCreateAccounts, &v.CanBulkImport, &v.CanUpdateCredentials, &v.CanReauthorizeOAuth, &v.CanTestAccounts, &v.CanPauseAccounts, &v.CanRequestRetire, &v.CanManageProxies, &v.CanManageGroups, &v.CanManagePolicyTemplates, &v.CanManageCCTemplates, &v.CanViewAccountStats, &v.CanScheduleAccountTests, &v.CanDuplicateAccounts, &v.CanRefreshOAuthTokens, &v.CanRecoverAccountState, &v.CanResetAccountQuota, &v.CanSetAccountPrivacy, &v.CanCreateSparkShadows, pq.Array(&v.AllowedPlatforms), pq.Array(&v.AllowedAccountTypes), &v.MaxAccounts, &v.MaxProxies, &v.MaxGroups, &v.MaxPolicyTemplates, &v.MaxCCTemplates, &v.MaxPendingAccounts, &v.MaxConcurrencyPerAccount, &v.MaxPriority, &v.MaxBulkImport, &v.RequireAccountApproval, &v.CreatedAt, &v.UpdatedAt); err != nil {
		return nil, err
	}
	return &v, nil
}
