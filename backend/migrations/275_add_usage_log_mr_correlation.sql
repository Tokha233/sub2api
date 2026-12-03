-- MR gateway correlation keys for consumer-side usage reconciliation.
-- Nullable by design so historical usage rows remain unchanged.
ALTER TABLE usage_logs
    ADD COLUMN IF NOT EXISTS mr_trace_id VARCHAR(128),
    ADD COLUMN IF NOT EXISTS mr_request_id VARCHAR(128);

COMMENT ON COLUMN usage_logs.mr_trace_id IS
    'MR gateway trace identifier captured from the inbound request header';

COMMENT ON COLUMN usage_logs.mr_request_id IS
    'MR gateway request identifier captured from the inbound request header';
