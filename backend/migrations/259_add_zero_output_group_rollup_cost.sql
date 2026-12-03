-- Keep the group usage rollup's customer-facing amount (excluding successful
-- token requests whose response reported zero output tokens) alongside the
-- observed amount that includes those requests. This is reporting-only; the
-- request billing and balance deduction paths are unchanged.

ALTER TABLE usage_group_daily_rollups
    ADD COLUMN IF NOT EXISTS actual_cost_including_zero_output DECIMAL(20, 10) NOT NULL DEFAULT 0;

-- Existing rollups were written before the split existed. Rebuild the retained
-- buckets once so both columns have a correct baseline. The rollup state stores
-- the timezone used for bucket_date; fall back to the historical default when
-- upgrading a database that predates that column.
WITH rollup_state AS (
    SELECT
        COALESCE(NULLIF(timezone_name, ''), 'Asia/Shanghai') AS timezone_name,
        closed_before,
        (retained_from AT TIME ZONE COALESCE(NULLIF(timezone_name, ''), 'Asia/Shanghai'))::date AS retained_date
    FROM usage_group_rollup_state
    WHERE id = 1
), rollup_usage AS (
    SELECT
        (ul.created_at AT TIME ZONE state.timezone_name)::date AS bucket_date,
        ul.group_id,
        COALESCE(SUM(CASE
            WHEN NOT (
                COALESCE(NULLIF(TRIM(ul.billing_mode), ''), 'token') = 'token'
                AND COALESCE(ul.output_tokens, 0) <= 0
                AND COALESCE(ul.image_count, 0) <= 0
                AND COALESCE(ul.video_count, 0) <= 0
                AND COALESCE(ul.image_input_tokens, 0) <= 0
                AND COALESCE(ul.image_output_tokens, 0) <= 0
            ) THEN COALESCE(ul.actual_cost, 0)
            ELSE 0
        END), 0) AS actual_cost,
        COALESCE(SUM(ul.actual_cost), 0) AS actual_cost_including_zero_output
    FROM usage_logs ul
    CROSS JOIN rollup_state state
    WHERE ul.group_id IS NOT NULL
      AND (
          ul.actual_cost > 0 OR (
              COALESCE(NULLIF(TRIM(ul.billing_mode), ''), 'token') = 'token'
              AND COALESCE(ul.output_tokens, 0) <= 0
              AND COALESCE(ul.image_count, 0) <= 0
              AND COALESCE(ul.video_count, 0) <= 0
              AND COALESCE(ul.image_input_tokens, 0) <= 0
              AND COALESCE(ul.image_output_tokens, 0) <= 0
              AND COALESCE(ul.total_cost, 0) > 0
          )
      )
    GROUP BY 1, 2
)
UPDATE usage_group_daily_rollups rollup
SET actual_cost = usage.actual_cost,
    actual_cost_including_zero_output = usage.actual_cost_including_zero_output,
    computed_at = NOW()
FROM rollup_usage usage
CROSS JOIN rollup_state state
WHERE rollup.bucket_date = usage.bucket_date
  AND rollup.group_id = usage.group_id
  AND rollup.bucket_date >= state.retained_date
  AND rollup.bucket_date < state.closed_before;

WITH rollup_state AS (
    SELECT
        COALESCE(NULLIF(timezone_name, ''), 'Asia/Shanghai') AS timezone_name,
        closed_before,
        (retained_from AT TIME ZONE COALESCE(NULLIF(timezone_name, ''), 'Asia/Shanghai'))::date AS retained_date
    FROM usage_group_rollup_state
    WHERE id = 1
)
UPDATE usage_group_daily_rollups rollup
SET actual_cost = 0,
    actual_cost_including_zero_output = 0,
    computed_at = NOW()
FROM rollup_state state
WHERE rollup.bucket_date >= state.retained_date
  AND rollup.bucket_date < state.closed_before
  AND NOT EXISTS (
    SELECT 1
    FROM usage_logs ul
    WHERE ul.group_id = rollup.group_id
      AND (ul.created_at AT TIME ZONE state.timezone_name)::date = rollup.bucket_date
);
