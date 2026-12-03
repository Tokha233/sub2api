-- Keep both reporting views in dashboard rollups. The default columns are the
-- amount excluding zero-output token rows; the *_including_zero_output columns
-- include those rows as observed. This is a reporting split only and does not
-- alter the real billing or deduction path.

ALTER TABLE usage_dashboard_hourly
    ADD COLUMN IF NOT EXISTS total_cost_including_zero_output DECIMAL(20, 10) NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS actual_cost_including_zero_output DECIMAL(20, 10) NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS account_cost_including_zero_output DECIMAL(20, 10) NOT NULL DEFAULT 0;

ALTER TABLE usage_dashboard_daily
    ADD COLUMN IF NOT EXISTS total_cost_including_zero_output DECIMAL(20, 10) NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS actual_cost_including_zero_output DECIMAL(20, 10) NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS account_cost_including_zero_output DECIMAL(20, 10) NOT NULL DEFAULT 0;
