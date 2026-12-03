package repository

import (
	"context"

	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
	"github.com/Wei-Shaw/sub2api/internal/service"
)

// setVendorUsagePreference commits the boolean and its audit record together.
// Authorization is rechecked under row locks so reassignment cannot race a write.
func (r *accountRepository) setVendorUsagePreference(ctx context.Context, vendorID int64, account *service.Account, flag string, enabled bool) error {
	eligibility, action := opencodeGoUsageEligibleSQL, "account.opencode_go_usage.auto_refresh"
	if flag == service.OllamaCloudUsageAutoRefreshExtraKey {
		eligibility, action = ollamaCloudUsageEligibleSQL, "account.ollama_cloud_usage.auto_refresh"
	}
	apiKey, ok := account.Credentials["api_key"].(string)
	if !ok || apiKey == "" {
		return service.ErrAccountNotFound
	}
	result, err := r.sql.ExecContext(ctx, `
	WITH members AS MATERIALIZED (
		SELECT id, CASE WHEN $4::text = 'ollama_cloud_usage_auto_refresh'
			THEN COALESCE(extra->>'ollama_cloud_usage_session','') <> '' ELSE true END AS configured
		FROM accounts WHERE deleted_at IS NULL AND `+eligibility+`
		AND credentials->>'api_key'=$3 ORDER BY id FOR NO KEY UPDATE
	), owned AS MATERIALIZED (
		SELECT b.account_id FROM vendor_account_bindings b JOIN members m ON m.id=b.account_id
		JOIN vendors v ON v.id=b.vendor_id JOIN vendor_self_service_policies p ON p.vendor_id=v.id
		WHERE v.id=$1 AND lower(trim(v.status))='active' AND p.can_view_account_stats
		ORDER BY b.account_id FOR SHARE OF b,v,p
	), reviewed AS MATERIALIZED (
		SELECT meta.review_status FROM vendor_account_metadata meta JOIN owned o USING(account_id)
		WHERE meta.vendor_id=$1 ORDER BY meta.account_id FOR SHARE OF meta
	), updated AS (
		UPDATE accounts a SET extra=coalesce(a.extra,'{}'::jsonb)||jsonb_build_object($4::text,$5::boolean), updated_at=now()
		FROM owned WHERE a.id=owned.account_id AND EXISTS (SELECT 1 FROM owned WHERE account_id=$2)
		AND (SELECT count(*) FROM members)=(SELECT count(*) FROM owned)
		AND EXISTS (SELECT 1 FROM members WHERE configured)
		AND NOT EXISTS (SELECT 1 FROM reviewed WHERE review_status='retired')
		RETURNING a.id
	)
	INSERT INTO vendor_audit_logs(vendor_id,action,resource_type,resource_id,metadata)
	SELECT $1,$6,'account',$2,jsonb_build_object('enabled',$5::boolean) FROM updated WHERE id=$2
	`, vendorID, account.ID, apiKey, flag, enabled, action)
	if err != nil {
		return err
	}
	n, err := result.RowsAffected()
	if err == nil && n != 1 {
		return infraerrors.Forbidden("VENDOR_USAGE_UPDATE_UNAVAILABLE", "This operation is not enabled for the vendor")
	}
	return err
}
