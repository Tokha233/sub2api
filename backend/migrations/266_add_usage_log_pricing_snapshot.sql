ALTER TABLE usage_logs
    ADD COLUMN IF NOT EXISTS pricing_snapshot JSONB NULL;

COMMENT ON COLUMN usage_logs.pricing_snapshot IS
    'Immutable catalog and effective per-token price-card snapshot for this usage event';
