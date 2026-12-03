-- Keep account-statistics pricing in parity with channel pricing.
-- This migration is additive; existing migrations remain immutable.
ALTER TABLE channel_account_stats_model_pricing
    ADD COLUMN IF NOT EXISTS fast_multiplier NUMERIC(12,6),
    ADD COLUMN IF NOT EXISTS flex_multiplier NUMERIC(12,6),
    ADD COLUMN IF NOT EXISTS max_reasoning_effort_multiplier NUMERIC(12,6),
    ADD COLUMN IF NOT EXISTS image_input_price NUMERIC(20,12);

ALTER TABLE channel_account_stats_pricing_intervals
    ADD COLUMN IF NOT EXISTS input_multiplier NUMERIC(12,6),
    ADD COLUMN IF NOT EXISTS output_multiplier NUMERIC(12,6),
    ADD COLUMN IF NOT EXISTS cache_write_multiplier NUMERIC(12,6),
    ADD COLUMN IF NOT EXISTS cache_read_multiplier NUMERIC(12,6);

COMMENT ON COLUMN channel_account_stats_model_pricing.image_input_price IS
    'Image input price per token for account statistics pricing';
