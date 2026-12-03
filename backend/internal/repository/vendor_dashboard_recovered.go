package repository

import (
	"context"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/timezone"
	"github.com/Wei-Shaw/sub2api/internal/service"
)

const vendorDashboardEntitiesSQL = `WITH scoped_logs AS (
			SELECT ul.user_id, ul.api_key_id
			FROM usage_logs ul
			WHERE TRUE AND EXISTS (
			SELECT 1 FROM vendor_account_bindings scope_vendor_accounts
			JOIN accounts scope_vendor_scope_accounts
			  ON scope_vendor_scope_accounts.id = scope_vendor_accounts.account_id
			 AND scope_vendor_scope_accounts.deleted_at IS NULL
			WHERE scope_vendor_accounts.account_id = ul.account_id
			  AND scope_vendor_accounts.vendor_id = $1
		)
		)
		SELECT
			(SELECT COUNT(*) FROM users u
			 WHERE u.deleted_at IS NULL
			   AND EXISTS (SELECT 1 FROM scoped_logs sl WHERE sl.user_id = u.id)) AS total_users,
			(SELECT COUNT(*) FROM users u
			 WHERE u.deleted_at IS NULL AND u.created_at >= $2
			   AND EXISTS (SELECT 1 FROM scoped_logs sl WHERE sl.user_id = u.id)) AS today_new_users,
			(SELECT COUNT(*) FROM api_keys k
			 WHERE k.deleted_at IS NULL
			   AND EXISTS (SELECT 1 FROM scoped_logs sl WHERE sl.api_key_id = k.id)) AS total_api_keys,
			(SELECT COUNT(*) FROM api_keys k
			 WHERE k.deleted_at IS NULL AND k.status = $3
			   AND EXISTS (SELECT 1 FROM scoped_logs sl WHERE sl.api_key_id = k.id)) AS active_api_keys`

const vendorDashboardAccountsSQL = `SELECT
			COUNT(*) AS total_accounts,
			COUNT(*) FILTER (WHERE a.status = $1 AND a.schedulable = TRUE) AS normal_accounts,
			COUNT(*) FILTER (WHERE a.status = $2) AS error_accounts,
			COUNT(*) FILTER (WHERE a.rate_limited_at IS NOT NULL AND a.rate_limit_reset_at > $3) AS ratelimit_accounts,
			COUNT(*) FILTER (WHERE a.overload_until IS NOT NULL AND a.overload_until > $4) AS overload_accounts
		FROM accounts a
		WHERE a.deleted_at IS NULL AND EXISTS (
			SELECT 1 FROM vendor_account_bindings scope_vendor_accounts
			JOIN accounts scope_vendor_scope_accounts
			  ON scope_vendor_scope_accounts.id = scope_vendor_accounts.account_id
			 AND scope_vendor_scope_accounts.deleted_at IS NULL
			WHERE scope_vendor_accounts.account_id = a.id
			  AND scope_vendor_accounts.vendor_id = $5
		)`

const vendorDashboardUsageSQL = `WITH scoped_logs AS (
			SELECT
				created_at, user_id, input_tokens, output_tokens,
				cache_creation_tokens, cache_read_tokens, total_cost, actual_cost,
				COALESCE(account_stats_cost, total_cost) * COALESCE(account_rate_multiplier, 1) AS account_cost,
				(
        COALESCE(NULLIF(TRIM(ul.billing_mode), ''), 'token') = 'token'
        AND COALESCE(ul.output_tokens, 0) <= 0
        AND COALESCE(ul.image_count, 0) <= 0
        AND COALESCE(ul.video_count, 0) <= 0
        AND COALESCE(ul.image_input_tokens, 0) <= 0
        AND COALESCE(ul.image_output_tokens, 0) <= 0
    ) AS zero_output_token,
				COALESCE(duration_ms, 0) AS duration_ms
			FROM usage_logs ul
			WHERE ul.created_at < $2
			  AND TRUE
		 AND EXISTS (
			SELECT 1 FROM vendor_account_bindings scope_vendor_accounts
			JOIN accounts scope_vendor_scope_accounts
			  ON scope_vendor_scope_accounts.id = scope_vendor_accounts.account_id
			 AND scope_vendor_scope_accounts.deleted_at IS NULL
			WHERE scope_vendor_accounts.account_id = ul.account_id
			  AND scope_vendor_accounts.vendor_id = $5
		)
		)
		SELECT
			COUNT(*) AS total_requests,
			COALESCE(SUM(input_tokens), 0) AS total_input_tokens,
			COALESCE(SUM(output_tokens), 0) AS total_output_tokens,
			COALESCE(SUM(cache_creation_tokens), 0) AS total_cache_creation_tokens,
			COALESCE(SUM(cache_read_tokens), 0) AS total_cache_read_tokens,
			COALESCE(SUM(CASE WHEN NOT zero_output_token THEN COALESCE(total_cost, 0) ELSE 0 END), 0) AS total_cost,
			COALESCE(SUM(CASE WHEN NOT zero_output_token THEN COALESCE(actual_cost, 0) ELSE 0 END), 0) AS total_actual_cost,
			COALESCE(SUM(CASE WHEN NOT zero_output_token THEN COALESCE(account_cost, 0) ELSE 0 END), 0) AS total_account_cost,
			COALESCE(SUM(total_cost), 0) AS total_cost_including_zero_output,
			COALESCE(SUM(actual_cost), 0) AS total_actual_cost_including_zero_output,
			COALESCE(SUM(account_cost), 0) AS total_account_cost_including_zero_output,
			COALESCE(AVG(duration_ms), 0) AS average_duration_ms,
			COUNT(*) FILTER (WHERE created_at >= $1 AND created_at < $2) AS today_requests,
			COALESCE(SUM(input_tokens) FILTER (WHERE created_at >= $1 AND created_at < $2), 0) AS today_input_tokens,
			COALESCE(SUM(output_tokens) FILTER (WHERE created_at >= $1 AND created_at < $2), 0) AS today_output_tokens,
			COALESCE(SUM(cache_creation_tokens) FILTER (WHERE created_at >= $1 AND created_at < $2), 0) AS today_cache_creation_tokens,
			COALESCE(SUM(cache_read_tokens) FILTER (WHERE created_at >= $1 AND created_at < $2), 0) AS today_cache_read_tokens,
			COALESCE(SUM(CASE WHEN NOT zero_output_token THEN COALESCE(total_cost, 0) ELSE 0 END) FILTER (WHERE created_at >= $1 AND created_at < $2), 0) AS today_cost,
			COALESCE(SUM(CASE WHEN NOT zero_output_token THEN COALESCE(actual_cost, 0) ELSE 0 END) FILTER (WHERE created_at >= $1 AND created_at < $2), 0) AS today_actual_cost,
			COALESCE(SUM(CASE WHEN NOT zero_output_token THEN COALESCE(account_cost, 0) ELSE 0 END) FILTER (WHERE created_at >= $1 AND created_at < $2), 0) AS today_account_cost,
			COALESCE(SUM(total_cost) FILTER (WHERE created_at >= $1 AND created_at < $2), 0) AS today_cost_including_zero_output,
			COALESCE(SUM(actual_cost) FILTER (WHERE created_at >= $1 AND created_at < $2), 0) AS today_actual_cost_including_zero_output,
			COALESCE(SUM(account_cost) FILTER (WHERE created_at >= $1 AND created_at < $2), 0) AS today_account_cost_including_zero_output,
			COUNT(DISTINCT user_id) FILTER (WHERE created_at >= $1 AND created_at < $2) AS active_users,
			COUNT(DISTINCT user_id) FILTER (WHERE created_at >= $3 AND created_at < $2) AS hourly_active_users,
			COUNT(*) FILTER (WHERE created_at >= $4 AND created_at < $2) / 5 AS rpm,
			(COALESCE(SUM(input_tokens + output_tokens + cache_creation_tokens + cache_read_tokens)
				FILTER (WHERE created_at >= $4 AND created_at < $2), 0) / 5)::bigint AS tpm
		FROM scoped_logs`

func (r *vendorRepository) GetVendorDashboardStats(ctx context.Context, vendorID int64) (*model.VendorDashboardUsageStats, error) {
	if vendorID <= 0 {
		return nil, service.ErrVendorScopeRequired
	}
	result := new(model.VendorDashboardUsageStats)
	now := timezone.Now()
	today := timezone.StartOfDay(now)
	if err := r.db.QueryRowContext(ctx, vendorDashboardEntitiesSQL, vendorID, today, "active").Scan(&result.TotalUsers, &result.TodayNewUsers, &result.TotalAPIKeys, &result.ActiveAPIKeys); err != nil {
		return nil, err
	}
	if err := r.db.QueryRowContext(ctx, vendorDashboardAccountsSQL, "active", "error", now, now, vendorID).Scan(&result.TotalAccounts, &result.NormalAccounts, &result.ErrorAccounts, &result.RateLimitAccounts, &result.OverloadAccounts); err != nil {
		return nil, err
	}
	err := r.db.QueryRowContext(ctx, vendorDashboardUsageSQL, today, now, now.Truncate(time.Hour), now.Add(-5*time.Minute), vendorID).Scan(
		&result.TotalRequests, &result.TotalInputTokens, &result.TotalOutputTokens, &result.TotalCacheCreationTokens, &result.TotalCacheReadTokens,
		&result.TotalCost, &result.TotalActualCost, &result.TotalAccountCost, &result.TotalCostIncludingZeroOutput, &result.TotalActualCostIncludingZeroOutput, &result.TotalAccountCostIncludingZeroOutput, &result.AverageDurationMs,
		&result.TodayRequests, &result.TodayInputTokens, &result.TodayOutputTokens, &result.TodayCacheCreationTokens, &result.TodayCacheReadTokens,
		&result.TodayCost, &result.TodayActualCost, &result.TodayAccountCost, &result.TodayCostIncludingZeroOutput, &result.TodayActualCostIncludingZeroOutput, &result.TodayAccountCostIncludingZeroOutput,
		&result.ActiveUsers, &result.HourlyActiveUsers, &result.Rpm, &result.Tpm)
	if err != nil {
		return nil, err
	}
	result.TotalTokens = result.TotalInputTokens + result.TotalOutputTokens + result.TotalCacheCreationTokens + result.TotalCacheReadTokens
	result.TodayTokens = result.TodayInputTokens + result.TodayOutputTokens + result.TodayCacheCreationTokens + result.TodayCacheReadTokens
	return result, nil
}
