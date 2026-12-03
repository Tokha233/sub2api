-- Consumer-side correlation key for usage detail reconciliation.
-- Nullable by design: historical rows remain NULL and are not backfilled.
ALTER TABLE usage_logs
    ADD COLUMN IF NOT EXISTS trace_id VARCHAR(128);

CREATE INDEX IF NOT EXISTS idx_usage_logs_trace_id
    ON usage_logs (trace_id)
    WHERE trace_id IS NOT NULL;

COMMENT ON COLUMN usage_logs.trace_id IS
    'Consumer-side correlation key (ccg-...) for usage detail reconciliation; NULL for historical rows';
