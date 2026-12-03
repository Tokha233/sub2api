-- Reconcile group usage rollups after the zero-output reporting split.
--
-- Migration 259 backfilled only rows that had a positive recorded cost. That
-- predicate is not a valid usage-population test: free/zero-rate requests can
-- have actual_cost = 0 and still belong to the observed population. Rebuild
-- both amount views from every retained usage log so the result is correct
-- whether 259 has already run or this is a fresh install.

ALTER TABLE usage_group_daily_rollups
    ADD COLUMN IF NOT EXISTS actual_cost_including_zero_output DECIMAL(20, 10) NOT NULL DEFAULT 0;

WITH params AS (
    SELECT
        COALESCE(NULLIF(timezone_name, ''), 'Asia/Shanghai') AS tz,
        closed_before,
        (retained_from AT TIME ZONE COALESCE(NULLIF(timezone_name, ''), 'Asia/Shanghai'))::date AS retained_date
    FROM usage_group_rollup_state
    WHERE id = 1
), usage_by_day AS (
    SELECT
        (ul.created_at AT TIME ZONE p.tz)::date AS bucket_date,
        ul.group_id,
        COALESCE(SUM(CASE WHEN NOT (
            COALESCE(NULLIF(BTRIM(ul.billing_mode), ''), 'token') = 'token'
            AND COALESCE(ul.output_tokens, 0) <= 0
            AND COALESCE(ul.image_count, 0) <= 0
            AND COALESCE(ul.video_count, 0) <= 0
            AND COALESCE(ul.image_input_tokens, 0) <= 0
            AND COALESCE(ul.image_output_tokens, 0) <= 0
        ) THEN COALESCE(ul.actual_cost, 0) ELSE 0 END), 0) AS actual_cost,
        COALESCE(SUM(ul.actual_cost), 0) AS actual_cost_including_zero_output
    FROM usage_logs ul
    CROSS JOIN params p
    WHERE ul.group_id IS NOT NULL
    GROUP BY 1, 2
)
UPDATE usage_group_daily_rollups r
SET actual_cost = u.actual_cost,
    actual_cost_including_zero_output = u.actual_cost_including_zero_output,
    computed_at = NOW()
FROM usage_by_day u
JOIN params p ON TRUE
WHERE r.bucket_date = u.bucket_date
  AND r.group_id = u.group_id
  AND r.bucket_date >= p.retained_date
  AND r.bucket_date < p.closed_before;

WITH params AS (
    SELECT
        COALESCE(NULLIF(timezone_name, ''), 'Asia/Shanghai') AS tz,
        closed_before,
        (retained_from AT TIME ZONE COALESCE(NULLIF(timezone_name, ''), 'Asia/Shanghai'))::date AS retained_date
    FROM usage_group_rollup_state
    WHERE id = 1
)
UPDATE usage_group_daily_rollups r
SET actual_cost = 0,
    actual_cost_including_zero_output = 0,
    computed_at = NOW()
FROM params p
WHERE r.bucket_date >= p.retained_date
  AND r.bucket_date < p.closed_before
  AND NOT EXISTS (
    SELECT 1
    FROM usage_logs ul
    WHERE ul.group_id = r.group_id
      AND (ul.created_at AT TIME ZONE p.tz)::date = r.bucket_date
);
