-- Build reconciliation indexes without blocking existing usage writers.
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_usage_logs_mr_trace_id
    ON usage_logs (mr_trace_id)
    WHERE mr_trace_id IS NOT NULL;

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_usage_logs_mr_request_id
    ON usage_logs (mr_request_id)
    WHERE mr_request_id IS NOT NULL;
