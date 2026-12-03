package repository

import (
	"context"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

const poolFailurePredicate = `(COALESCE(ops_error_logs.is_count_tokens, FALSE) = FALSE
 AND COALESCE(ops_error_logs.status_code, 0) <> 499
 AND COALESCE(LOWER(TRIM(ops_error_logs.error_owner)), 'platform') <> 'client'
 AND LOWER(COALESCE(ops_error_logs.error_type, '')) NOT IN ('invalid_request_error', 'cyber_policy', 'cyber_policy_session_blocked')
 AND (COALESCE(ops_error_logs.status_code, 0) >= 400 OR LOWER(COALESCE(ops_error_logs.error_phase, '')) IN ('auth', 'upstream', 'network')))`

func (r *usageLogRepository) PoolOutcomes(ctx context.Context, ids []int64, start, end time.Time) (int64, int64, error) {
	var successes, failures int64
	err := scanSingleRow(ctx, r.sql, `SELECT
 (SELECT COUNT(*) FROM usage_logs WHERE account_id=ANY($1) AND created_at >= $2 AND created_at < $3),
 (SELECT COUNT(*) FROM ops_error_logs WHERE account_id=ANY($1) AND created_at >= $2 AND created_at < $3 AND `+poolFailurePredicate+`)`,
		[]any{pq.Array(ids), start, end}, &successes, &failures)
	return successes, failures, err
}

// Pool inventory is shared. Only the current owner's row contributes its configured name and diagnostic text to search.
func (r *vendorRepository) VendorPoolAccounts(ctx context.Context, vendorID int64, observed time.Time) ([]*model.VendorAccountSummary, error) {
	if vendorID <= 0 {
		return nil, service.ErrVendorScopeRequired
	}
	rows, err := r.db.QueryContext(ctx, `
  WITH owners AS (
    SELECT DISTINCT ON (account_id) account_id, vendor_id
    FROM vendor_account_bindings
    ORDER BY account_id, created_at ASC NULLS LAST, vendor_id
  ), owner_usage AS (
    SELECT ul.account_id, SUM(`+usageLogAccountCostExpression("ul")+`) AS cost
    FROM usage_logs ul
    JOIN owners ON owners.account_id = ul.account_id AND owners.vendor_id = $1
    WHERE ul.created_at < $2 GROUP BY ul.account_id
  ), successes AS (
    SELECT account_id, COUNT(*) AS n,
      COUNT(*) FILTER (WHERE created_at >= date_trunc('minute', $2::timestamptz)) AS rpm
    FROM usage_logs
    WHERE created_at >= $2::timestamptz - interval '24 hours' AND created_at < $2
    GROUP BY account_id
  ), failures AS (
    SELECT account_id, COUNT(*) AS n,
      COUNT(*) FILTER (WHERE created_at >= date_trunc('minute', $2::timestamptz)) AS rpm
    FROM ops_error_logs
    WHERE created_at >= $2::timestamptz - interval '24 hours' AND created_at < $2
      AND `+poolFailurePredicate+`
    GROUP BY account_id
  )
  SELECT a.id, CASE WHEN o.vendor_id = $1 THEN a.name ELSE CONCAT('账号 #', a.id) END,
    a.platform, a.type,
    CASE WHEN a.platform IN ('kimi','zhipu','deepseek','minimax')
           AND protocol.value IN ('chat_completions','anthropic','adaptive') THEN protocol.value
         WHEN a.platform IN ('kimi','deepseek','minimax') AND protocol.value = 'responses' THEN 'responses'
         ELSE 'chat_completions' END,
    a.status, CASE WHEN o.vendor_id = $1 THEN COALESCE(a.error_message, '') ELSE '' END,
    a.schedulable, a.rate_limit_reset_at, a.overload_until, a.temp_unschedulable_until,
    o.vendor_id, CASE WHEN o.vendor_id = $1 THEN COALESCE(v.username, '')
                      WHEN o.vendor_id IS NULL THEN '平台/管理员' ELSE '其他供应商' END,
    COALESCE(s.n, 0), COALESCE(f.n, 0), COALESCE(s.rpm, 0) + COALESCE(f.rpm, 0),
    CASE WHEN a.extra->>'quota_daily_limit' ~ '^[0-9]+(\.[0-9]+)?$'
         THEN (a.extra->>'quota_daily_limit')::double precision END,
    CASE WHEN a.extra->>'quota_weekly_limit' ~ '^[0-9]+(\.[0-9]+)?$'
         THEN (a.extra->>'quota_weekly_limit')::double precision END
  FROM accounts a
  CROSS JOIN LATERAL (VALUES (COALESCE(NULLIF(BTRIM(a.credentials->>'api_protocol'), ''), 'chat_completions'))) protocol(value)
  LEFT JOIN owners o ON o.account_id = a.id
  LEFT JOIN vendors v ON v.id = o.vendor_id
  LEFT JOIN owner_usage u ON u.account_id = a.id
  LEFT JOIN successes s ON s.account_id = a.id
  LEFT JOIN failures f ON f.account_id = a.id
  WHERE a.deleted_at IS NULL ORDER BY COALESCE(u.cost, 0) DESC, a.id`, vendorID, observed)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var accounts []*model.VendorAccountSummary
	for rows.Next() {
		var a model.VendorAccountSummary
		if err := rows.Scan(&a.ID, &a.Name, &a.Platform, &a.Type, &a.Protocol, &a.Status, &a.ErrorMessage, &a.Schedulable,
			&a.RateLimitResetAt, &a.OverloadUntil, &a.TempUnschedulableUntil, &a.OwnerVendorID, &a.OwnerUsername,
			&a.SuccessCount24h, &a.FailureCount24h, &a.CurrentRPM, &a.QuotaDailyLimit, &a.QuotaWeeklyLimit); err != nil {
			return nil, err
		}
		accounts = append(accounts, &a)
	}
	return accounts, rows.Err()
}
