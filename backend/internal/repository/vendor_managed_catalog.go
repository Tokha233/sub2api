package repository

import (
	"context"
	"encoding/json"
	"fmt"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

const vendorManagedProxiesQuery = `SELECT p.id,p.name,p.protocol,p.host,p.port,p.status,p.expires_at,p.expiry_warn_days,
			(vpo.proxy_id IS NOT NULL) AS owned, (vpo.proxy_id IS NULL) AS read_only,
			p.created_at,p.updated_at
		FROM vendor_proxy_bindings vpb
		JOIN proxies p ON p.id=vpb.proxy_id AND p.deleted_at IS NULL
		LEFT JOIN vendor_proxy_ownership vpo ON vpo.vendor_id=vpb.vendor_id AND vpo.proxy_id=vpb.proxy_id
		WHERE vpb.vendor_id=$1
		ORDER BY p.id`

func (r *vendorRepository) ListVendorManagedProxies(ctx context.Context, vendorID int64) ([]*model.VendorManagedProxy, error) {
	rows, err := r.db.QueryContext(ctx, vendorManagedProxiesQuery, vendorID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	proxies := make([]*model.VendorManagedProxy, 0)
	for rows.Next() {
		var p model.VendorManagedProxy
		err = rows.Scan(&p.ID, &p.Name, &p.Protocol, &p.Host, &p.Port, &p.Status, &p.ExpiresAt, &p.ExpiryWarnDays, &p.Owned, &p.ReadOnly, &p.CreatedAt, &p.UpdatedAt)
		if err != nil {
			return nil, err
		}
		proxies = append(proxies, &p)
	}
	return proxies, rows.Err()
}

const vendorManagedAccountProjection = `SELECT a.id, a.name, a.notes, a.platform, a.type, a.proxy_id, a.cc_template_id,
		a.rate_multiplier, a.load_factor, a.auto_pause_on_expired,
		CASE WHEN a.extra ->> 'upstream_billing_probe_enabled' = 'true' THEN true ELSE false END,
		CASE WHEN a.extra ->> 'upstream_billing_rate_sync_enabled' = 'true' THEN true ELSE false END,
		COALESCE((
	SELECT jsonb_object_agg(entry.key, entry.value)
	FROM jsonb_each(COALESCE(a.extra, '{}'::jsonb)) AS entry(key, value)
	WHERE entry.key IN (
		'base_rpm', 'base_tpm', 'rpm_strategy', 'rpm_sticky_buffer',
		'max_sessions', 'session_idle_timeout_minutes', 'window_cost_limit',
		'window_cost_sticky_reserve', 'user_msg_queue_enabled', 'user_msg_queue_mode',
		'setup_token_max_input_tokens', 'enable_tls_fingerprint', 'tls_fingerprint_profile_id',
		'session_id_masking_enabled', 'cache_ttl_override_enabled', 'cache_ttl_override_target',
		'custom_base_url_enabled', 'custom_base_url', 'upstream_request_id_header',
		'openai_passthrough', 'openai_oauth_passthrough', 'openai_responses_flatten_namespaces',
		'openai_long_context_billing_enabled', 'openai_responses_mode', 'openai_compact_mode',
		'images_url_to_b64_json', 'openai_oauth_responses_websockets_v2_mode',
		'openai_oauth_responses_websockets_v2_enabled', 'openai_apikey_responses_websockets_v2_mode',
		'openai_apikey_responses_websockets_v2_enabled', 'responses_websockets_v2_enabled',
		'openai_ws_enabled', 'openai_ws_allow_store_recovery', 'openai_ws_force_http',
		'codex_cli_only', 'codex_cli_only_allow_app_server', 'codex_fingerprint_mode',
		'codex_image_generation_bridge', 'codex_image_generation_explicit_tool_policy',
		'anthropic_passthrough', 'anthropic_apikey_auth_scheme', 'web_search_emulation',
		'mixed_scheduling', 'allow_overages', 'grok_media_eligible',
		'grok_client_tool_cache_enabled', 'ollama_max_tokens_cap',
		'auto_pause_5h_threshold', 'auto_pause_7d_threshold', 'auto_pause_5h_disabled',
		'auto_pause_7d_disabled', 'auto_reset_credit_enabled',
		'auto_reset_credit_5h_threshold', 'auto_reset_credit_7d_threshold',
		'upstream_billing_probe_enabled'
	)
), '{}'::jsonb),
		COALESCE((
	SELECT jsonb_object_agg(entry.key, entry.value)
	FROM jsonb_each(COALESCE(a.credentials, '{}'::jsonb)) AS entry(key, value)
	WHERE entry.key IN (
		'model_mapping', 'compact_model_mapping', 'openai_capabilities', 'model_whitelist',
		'base_url', 'api_base_urls', 'api_protocol', 'account_mode',
		'protocol_rules', 'pool_mode', 'pool_mode_retry_count',
		'pool_mode_retry_status_codes', 'custom_error_codes_enabled',
		'custom_error_codes', 'zhipu_organization', 'zhipu_project',
		'aws_region', 'aws_force_global', 'project_id', 'location', 'vertex_location',
		'client_email', 'antigravity_project_id',
		'vertex_model_locations', 'tier_id', 'plan_type', 'auth_mode',
		'openai_auth_mode', 'intercept_warmup_requests'
	)
), '{}'::jsonb),
		COALESCE((
	SELECT jsonb_object_agg('has_' || entry.key, true)
	FROM jsonb_each(COALESCE(a.credentials, '{}'::jsonb)) AS entry(key, value)
	WHERE entry.key IN (
		'access_token', 'refresh_token', 'id_token', 'agent_private_key',
		'api_key', 'session_key', 'cookie', 'password', 'sso_token', 'sso',
		'sso-rw', 'clearTextPassword', 'aws_secret_access_key',
		'aws_session_token', 'service_account_json', 'service_account',
		'private_key'
	)
	AND entry.value IS NOT NULL
	AND entry.value <> 'null'::jsonb
	AND NOT (jsonb_typeof(entry.value) = 'string' AND entry.value #>> '{}' = '')
), '{}'::jsonb),
		a.concurrency, a.priority, a.status, a.schedulable, COALESCE(a.error_message,''),
		a.last_used_at, a.expires_at, a.created_at, a.updated_at,
		COALESCE(vam.review_status, 'approved'), vam.suspension_source,
		vam.last_credential_rotation_at, vam.retired_at,
		COALESCE((
			SELECT array_agg(ag.group_id ORDER BY ag.priority, ag.group_id)
			FROM account_groups ag WHERE ag.account_id=a.id
		), '{}') AS group_ids,
		a.parent_account_id
	FROM vendor_account_bindings vab
	JOIN accounts a ON a.id = vab.account_id
	LEFT JOIN vendor_account_metadata vam ON vam.account_id = a.id AND vam.vendor_id = vab.vendor_id
`
const vendorManagedAccountsQuery = vendorManagedAccountProjection + `
 WHERE vab.vendor_id = $1 AND a.deleted_at IS NULL ORDER BY a.id ASC`
const vendorManagedAccountQuery = vendorManagedAccountProjection + `
 WHERE vab.vendor_id = $1 AND a.id = $2 AND a.deleted_at IS NULL`

func (r *vendorRepository) ListVendorManagedAccounts(ctx context.Context, vendorID int64) ([]*model.VendorManagedAccount, error) {
	rows, err := r.db.QueryContext(ctx, vendorManagedAccountsQuery, vendorID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	accounts := make([]*model.VendorManagedAccount, 0)
	for rows.Next() {
		account, err := scanVendorManagedAccount(rows)
		if err != nil {
			return nil, err
		}
		accounts = append(accounts, account)
	}
	return accounts, rows.Err()
}

func (r *vendorRepository) GetVendorManagedAccount(ctx context.Context, vendorID, accountID int64) (*model.VendorManagedAccount, error) {
	return scanVendorManagedAccount(r.db.QueryRowContext(ctx, vendorManagedAccountQuery, vendorID, accountID))
}

func scanVendorManagedAccount(row rowScanner) (*model.VendorManagedAccount, error) {
	var a model.VendorManagedAccount
	var extra, publicSettings, presence []byte
	err := row.Scan(&a.ID, &a.Name, &a.Notes, &a.Platform, &a.Type, &a.ProxyID, &a.CCTemplateID,
		&a.RateMultiplier, &a.LoadFactor, &a.AutoPauseOnExpired, &a.UpstreamBillingProbeEnabled, &a.UpstreamBillingRateSyncEnabled,
		&extra, &publicSettings, &presence, &a.Concurrency, &a.Priority, &a.Status, &a.Schedulable, &a.ErrorMessage,
		&a.LastUsedAt, &a.ExpiresAt, &a.CreatedAt, &a.UpdatedAt, &a.ReviewStatus, &a.SuspensionSource,
		&a.LastCredentialRotationAt, &a.RetiredAt, pq.Array(&a.GroupIDs), &a.ParentAccountID)
	if err != nil {
		return nil, err
	}
	if err = json.Unmarshal(extra, &a.Extra); err != nil {
		return nil, fmt.Errorf("decode vendor account settings: %w", err)
	}
	if err = json.Unmarshal(publicSettings, &a.CredentialSettings); err != nil {
		return nil, fmt.Errorf("decode vendor credential settings: %w", err)
	}
	service.RedactVendorNestedSettings(a.CredentialSettings)
	if err = json.Unmarshal(presence, &a.CredentialSettingsStatus); err != nil {
		return nil, fmt.Errorf("decode vendor credential settings status: %w", err)
	}
	if a.Platform == service.PlatformOpenAI {
		if _, set := a.Extra["openai_long_context_billing_enabled"]; !set {
			a.Extra["openai_long_context_billing_enabled"] = false
		}
	}
	return &a, nil
}
