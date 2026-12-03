package repository

import (
	"context"
	"fmt"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"strings"
)

const vendorRequestHistoryCTE = `WITH combined AS (
	  SELECT
	    'success'::TEXT AS kind,
	    ul.created_at AS created_at,
	    ul.request_id AS request_id,
		COALESCE(ul.trace_id, '') AS trace_id,
		COALESCE(ul.mr_trace_id, '') AS mr_trace_id,
		COALESCE(ul.mr_request_id, '') AS mr_request_id,
	    COALESCE(NULLIF(g.platform, ''), NULLIF(a.platform, ''), '') AS platform,
	    ul.model AS model,
	    ul.duration_ms AS duration_ms,
	    ul.first_token_ms AS first_token_ms,
	    200::INT AS status_code,
	    NULL::BIGINT AS error_id,
	    NULL::TEXT AS phase,
	    NULL::TEXT AS severity,
	    NULL::TEXT AS message,
	    ul.user_id AS user_id,
	    ul.api_key_id AS api_key_id,
	    COALESCE(NULLIF(TRIM(u.username), ''), '') AS user_name,
	    COALESCE(NULLIF(TRIM(u.email), ''), '') AS user_email,
	    COALESCE(NULLIF(TRIM(ak.name), ''), '') AS api_key_name,
	    CASE
	      WHEN COALESCE(ak.key, '') = '' THEN ''
	      WHEN length(ak.key) <= 14 THEN '****'
	      ELSE left(ak.key, 6) || '****' || right(ak.key, 4)
	    END AS api_key_masked,
	    ul.account_id AS account_id,
	    COALESCE(NULLIF(TRIM(a.name), ''), '') AS account_name,
	    ul.group_id AS group_id,
	    COALESCE(NULLIF(TRIM(g.name), ''), '') AS group_name,
	    ul.stream AS stream,
	    ul.first_token_ms AS first_token_ms_for_stream,
	    COALESCE(ul.inbound_endpoint, '') AS inbound_endpoint,
	    COALESCE(ul.upstream_endpoint, '') AS upstream_endpoint,
	    COALESCE(ul.requested_model, '') AS requested_model,
	    COALESCE(ul.upstream_model, '') AS upstream_model,
	    COALESCE(ul.request_type, CASE WHEN ul.stream THEN 2 ELSE 1 END)::SMALLINT AS request_type,
	    COALESCE(ul.user_agent, '') AS user_agent,
	    COALESCE(ul.ip_address, '') AS client_ip,
	    COALESCE(ul.session_id, '') AS session_id,
	    COALESCE(ul.upstream_request_id, '') AS upstream_request_id,
	    ul.input_tokens AS input_tokens,
	    ul.output_tokens AS output_tokens,
	    ul.cache_creation_tokens AS cache_creation_tokens,
	    ul.cache_read_tokens AS cache_read_tokens,
	    ul.total_cost AS total_cost,
	    ul.actual_cost AS actual_cost,
	    COALESCE(ul.service_tier, '') AS service_tier,
	    COALESCE(ul.reasoning_effort, '') AS reasoning_effort,
	    COALESCE(ul.requested_reasoning_effort, '') AS requested_reasoning_effort,
		    COALESCE(ul.billing_mode, '') AS billing_mode,
		    COALESCE(ul.billing_tier, '') AS billing_tier,
		    COALESCE(ul.model_mapping_chain, '') AS model_mapping_chain,
		    ul.cache_creation_5m_tokens AS cache_creation_5m_tokens,
		    ul.cache_creation_1h_tokens AS cache_creation_1h_tokens,
		    ul.input_cost AS input_cost,
		    ul.output_cost AS output_cost,
		    ul.cache_creation_cost AS cache_creation_cost,
		    ul.cache_creation_5m_cost AS cache_creation_5m_cost,
		    ul.cache_creation_1h_cost AS cache_creation_1h_cost,
		    ul.cache_read_cost AS cache_read_cost,
		    ul.rate_multiplier AS rate_multiplier,
		    ul.account_rate_multiplier AS account_rate_multiplier,
		    ul.account_stats_cost AS account_stats_cost,
		    ul.cache_ttl_overridden AS cache_ttl_overridden,
		    ul.long_context_billing_applied AS long_context_billing_applied,
		    ul.pricing_snapshot AS pricing_snapshot
	  FROM usage_logs ul
	  LEFT JOIN groups g ON g.id = ul.group_id
	  LEFT JOIN accounts a ON a.id = ul.account_id
	  LEFT JOIN users u ON u.id = ul.user_id
	  LEFT JOIN api_keys ak ON ak.id = ul.api_key_id
	  WHERE ul.created_at >= $1 AND ul.created_at < $2
	
	  UNION ALL
	
	  SELECT
	    'error'::TEXT AS kind,
	    o.created_at AS created_at,
	    COALESCE(NULLIF(o.request_id,''), NULLIF(o.client_request_id,''), '') AS request_id,
		''::TEXT AS trace_id,
		''::TEXT AS mr_trace_id,
		''::TEXT AS mr_request_id,
	    COALESCE(NULLIF(o.platform, ''), NULLIF(g.platform, ''), NULLIF(a.platform, ''), '') AS platform,
	    o.model AS model,
	    o.duration_ms AS duration_ms,
	    o.time_to_first_token_ms AS first_token_ms,
	    o.status_code AS status_code,
	    o.id AS error_id,
	    o.error_phase AS phase,
	    o.severity AS severity,
	    o.error_message AS message,
	    o.user_id AS user_id,
	    o.api_key_id AS api_key_id,
	    COALESCE(NULLIF(TRIM(u.username), ''), '') AS user_name,
	    COALESCE(NULLIF(TRIM(u.email), ''), '') AS user_email,
	    COALESCE(NULLIF(TRIM(ak.name), ''), '') AS api_key_name,
	    CASE
	      WHEN COALESCE(ak.key, '') = '' THEN ''
	      WHEN length(ak.key) <= 14 THEN '****'
	      ELSE left(ak.key, 6) || '****' || right(ak.key, 4)
	    END AS api_key_masked,
	    o.account_id AS account_id,
	    COALESCE(NULLIF(TRIM(a.name), ''), '') AS account_name,
	    o.group_id AS group_id,
	    COALESCE(NULLIF(TRIM(g.name), ''), '') AS group_name,
	    o.stream AS stream,
	    o.time_to_first_token_ms AS first_token_ms_for_stream,
	    COALESCE(o.inbound_endpoint, o.request_path, '') AS inbound_endpoint,
	    COALESCE(o.upstream_endpoint, '') AS upstream_endpoint,
	    COALESCE(o.requested_model, '') AS requested_model,
	    COALESCE(o.upstream_model, '') AS upstream_model,
	    COALESCE(o.request_type, CASE WHEN o.stream THEN 2 ELSE 1 END)::SMALLINT AS request_type,
	    COALESCE(o.user_agent, '') AS user_agent,
	    COALESCE(o.client_ip::TEXT, '') AS client_ip,
	    ''::TEXT AS session_id,
	    ''::TEXT AS upstream_request_id,
	    0::INT AS input_tokens,
	    0::INT AS output_tokens,
	    0::INT AS cache_creation_tokens,
	    0::INT AS cache_read_tokens,
	    0::NUMERIC AS total_cost,
	    0::NUMERIC AS actual_cost,
	    ''::TEXT AS service_tier,
	    ''::TEXT AS reasoning_effort,
	    ''::TEXT AS requested_reasoning_effort,
		    ''::TEXT AS billing_mode,
		    ''::TEXT AS billing_tier,
		    ''::TEXT AS model_mapping_chain,
		    0::INT AS cache_creation_5m_tokens,
		    0::INT AS cache_creation_1h_tokens,
		    0::NUMERIC AS input_cost,
		    0::NUMERIC AS output_cost,
		    0::NUMERIC AS cache_creation_cost,
		    NULL::NUMERIC AS cache_creation_5m_cost,
		    NULL::NUMERIC AS cache_creation_1h_cost,
		    0::NUMERIC AS cache_read_cost,
		    1::NUMERIC AS rate_multiplier,
		    NULL::NUMERIC AS account_rate_multiplier,
		    NULL::NUMERIC AS account_stats_cost,
		    FALSE AS cache_ttl_overridden,
		    FALSE AS long_context_billing_applied,
		    NULL::jsonb AS pricing_snapshot
	  FROM ops_error_logs o
	  LEFT JOIN groups g ON g.id = o.group_id
	  LEFT JOIN accounts a ON a.id = o.account_id
	  LEFT JOIN users u ON u.id = o.user_id
	  LEFT JOIN api_keys ak ON ak.id = o.api_key_id
	  WHERE o.created_at >= $1 AND o.created_at < $2
	    AND COALESCE(o.status_code, 0) >= 400
	)`

func (r *opsRepository) listVendorRequestDetails(ctx context.Context, f *service.OpsRequestDetailFilter) ([]*service.OpsRequestDetail, int64, error) {
	if f.VendorID == nil || *f.VendorID <= 0 {
		return nil, 0, service.ErrVendorScopeRequired
	}
	page, size, lo, hi := f.Normalize()
	args := []any{lo.UTC(), hi.UTC()}
	conditions := make([]string, 0, 10)
	add := func(expr string, vals ...any) {
		ids := make([]any, len(vals))
		for i := range vals {
			ids[i] = len(args) + i + 1
		}
		conditions = append(conditions, fmt.Sprintf(expr, ids...))
		args = append(args, vals...)
	}
	if kind := strings.TrimSpace(strings.ToLower(f.Kind)); kind != "" && kind != "all" {
		if kind != "success" && kind != "error" {
			return nil, 0, fmt.Errorf("invalid kind")
		}
		add("kind = $%d", kind)
	}
	if v := strings.ToLower(strings.TrimSpace(f.Platform)); v != "" {
		add("platform = $%d", v)
	}
	if f.GroupID != nil {
		add("group_id = $%d", *f.GroupID)
	}
	add(`EXISTS (
						SELECT 1
						FROM vendor_account_bindings scope_vendor_accounts
						JOIN accounts scope_vendor_scope_accounts
						  ON scope_vendor_scope_accounts.id = scope_vendor_accounts.account_id
						 AND scope_vendor_scope_accounts.deleted_at IS NULL
						WHERE scope_vendor_accounts.account_id = combined.account_id
						  AND scope_vendor_accounts.vendor_id = $%d
					)`, *f.VendorID)
	if f.AccountID != nil {
		add("account_id = $%d", *f.AccountID)
	}
	if v := strings.TrimSpace(f.AccountQuery); v != "" {
		add("(LOWER(COALESCE(account_name,'')) LIKE $%d OR CAST(COALESCE(account_id, 0) AS TEXT) = $%d)", "%"+strings.ToLower(v)+"%", v)
	}
	if v := strings.TrimSpace(f.Model); v != "" {
		add("model = $%d", v)
	}
	if v := strings.TrimSpace(f.RequestID); v != "" {
		add("request_id = $%d", v)
	}
	if v := strings.TrimSpace(f.Query); v != "" {
		like := "%" + strings.ToLower(v) + "%"
		add("(LOWER(CONCAT_WS(' ', trace_id, mr_trace_id, mr_request_id, request_id)) LIKE $%d OR LOWER(COALESCE(model,'')) LIKE $%d OR LOWER(COALESCE(message,'')) LIKE $%d OR LOWER(COALESCE(account_name,'')) LIKE $%d OR LOWER(COALESCE(group_name,'')) LIKE $%d)", like, like, like, like, like)
	}
	where := " FROM combined WHERE " + strings.Join(conditions, " AND ")
	var total int64
	if err := r.db.QueryRowContext(ctx, vendorRequestHistoryCTE+" SELECT COUNT(1)"+where, args...).Scan(&total); err != nil {
		return nil, 0, err
	}
	order := "created_at DESC"
	switch strings.ToLower(strings.TrimSpace(f.Sort)) {
	case "", "created_at_desc":
	case "created_at_asc":
		order = "created_at ASC"
	case "duration_desc":
		order = "duration_ms DESC NULLS LAST, created_at DESC"
	case "ttft_desc":
		order = "first_token_ms DESC NULLS LAST, created_at DESC"
	default:
		return nil, 0, fmt.Errorf("invalid sort")
	}
	query := vendorRequestHistoryCTE + `
    SELECT
        COALESCE(kind,''),
        created_at,
        COALESCE(request_id,''),
        COALESCE(platform,''),
        COALESCE(model,''),
        duration_ms,
        status_code,
        error_id,
        COALESCE(phase,''),
        COALESCE(severity,''),
        COALESCE(message,''),
        account_id,
        COALESCE(account_name,''),
        group_id,
        stream,
        first_token_ms,
        COALESCE(inbound_endpoint,''),
        COALESCE(upstream_endpoint,''),
        COALESCE(requested_model,''),
        COALESCE(upstream_model,''),
        request_type,
        input_tokens,
        output_tokens,
        cache_creation_tokens,
        cache_creation_5m_tokens,
        cache_creation_1h_tokens,
        cache_read_tokens,
        input_cost,
        output_cost,
        cache_creation_cost,
        cache_creation_5m_cost,
        cache_creation_1h_cost,
        cache_read_cost,
        total_cost,
        actual_cost,
        rate_multiplier,
        COALESCE(service_tier,''),
        COALESCE(reasoning_effort,''),
        COALESCE(requested_reasoning_effort,''),
        COALESCE(billing_mode,''),
        COALESCE(billing_tier,''),
        COALESCE(model_mapping_chain,''),
        cache_ttl_overridden,
        long_context_billing_applied,
        pricing_snapshot` + where + " ORDER BY " + order + fmt.Sprintf(" LIMIT $%d OFFSET $%d", len(args)+1, len(args)+2)
	args = append(args, size, (page-1)*size)
	rows, err := r.db.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()
	result := make([]*service.OpsRequestDetail, 0, size)
	for rows.Next() {
		item := new(service.OpsRequestDetail)
		var requestType int16
		var snapshot []byte
		if err := rows.Scan(
			&item.Kind,
			&item.CreatedAt,
			&item.RequestID,
			&item.Platform,
			&item.Model,
			&item.DurationMs,
			&item.StatusCode,
			&item.ErrorID,
			&item.Phase,
			&item.Severity,
			&item.Message,
			&item.AccountID,
			&item.AccountName,
			&item.GroupID,
			&item.Stream,
			&item.FirstTokenMs,
			&item.InboundEndpoint,
			&item.UpstreamEndpoint,
			&item.RequestedModel,
			&item.UpstreamModel,
			&requestType,
			&item.InputTokens,
			&item.OutputTokens,
			&item.CacheCreationTokens,
			&item.CacheCreation5mTokens,
			&item.CacheCreation1hTokens,
			&item.CacheReadTokens,
			&item.InputCost,
			&item.OutputCost,
			&item.CacheCreationCost,
			&item.CacheCreation5mCost,
			&item.CacheCreation1hCost,
			&item.CacheReadCost,
			&item.TotalCost,
			&item.ActualCost,
			&item.RateMultiplier,
			&item.ServiceTier,
			&item.ReasoningEffort,
			&item.RequestedReasoningEffort,
			&item.BillingMode,
			&item.BillingTier,
			&item.ModelMappingChain,
			&item.CacheTTLOverridden,
			&item.LongContextBillingApplied,
			&snapshot,
		); err != nil {
			return nil, 0, err
		}
		item.RequestID = strings.TrimSpace(item.RequestID)
		item.Platform = strings.TrimSpace(item.Platform)
		item.Model = strings.TrimSpace(item.Model)
		item.Phase = strings.TrimSpace(item.Phase)
		item.Severity = strings.TrimSpace(item.Severity)
		item.Message = strings.TrimSpace(item.Message)
		item.AccountName = strings.TrimSpace(item.AccountName)
		item.InboundEndpoint = strings.TrimSpace(item.InboundEndpoint)
		item.UpstreamEndpoint = strings.TrimSpace(item.UpstreamEndpoint)
		item.RequestedModel = strings.TrimSpace(item.RequestedModel)
		item.UpstreamModel = strings.TrimSpace(item.UpstreamModel)
		item.ServiceTier = strings.TrimSpace(item.ServiceTier)
		item.ReasoningEffort = strings.TrimSpace(item.ReasoningEffort)
		item.RequestedReasoningEffort = strings.TrimSpace(item.RequestedReasoningEffort)
		item.BillingMode = strings.TrimSpace(item.BillingMode)
		item.BillingTier = strings.TrimSpace(item.BillingTier)
		item.ModelMappingChain = strings.TrimSpace(item.ModelMappingChain)
		item.RequestType = service.RequestTypeFromInt16(requestType).String()
		item.TotalTokens = item.InputTokens + item.OutputTokens + item.CacheCreationTokens + item.CacheReadTokens
		item.PricingSnapshot, _ = service.ParsePricingSnapshot(snapshot)
		result = append(result, item)
	}
	return result, total, rows.Err()
}
