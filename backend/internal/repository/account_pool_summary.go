package repository

import (
	"context"
	"time"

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
