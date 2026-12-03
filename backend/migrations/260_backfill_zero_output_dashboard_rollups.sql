-- Reconcile dashboard rollups created before the zero-output reporting split.
--
-- The legacy dashboard columns now mean "excluding token requests whose
-- response reported zero output tokens". The *_including_zero_output columns
-- retain the observed/raw amount. Rows older than the usage-log retention
-- window cannot be reconstructed, so their old values are kept as the
-- inclusive baseline instead of being replaced with zero.

-- 258 added these columns with a zero default. Seed existing rows before
-- recomputing buckets for which usage_logs are still available. The all-zero
-- guard keeps values produced by a newer aggregation worker intact if this
-- migration is run against a partially upgraded database.
UPDATE usage_dashboard_hourly
SET total_cost_including_zero_output = COALESCE(total_cost, 0),
    actual_cost_including_zero_output = COALESCE(actual_cost, 0),
    account_cost_including_zero_output = COALESCE(account_cost, 0)
WHERE COALESCE(total_cost_including_zero_output, 0) = 0
  AND COALESCE(actual_cost_including_zero_output, 0) = 0
  AND COALESCE(account_cost_including_zero_output, 0) = 0
  AND (
      COALESCE(total_cost, 0) <> 0
      OR COALESCE(actual_cost, 0) <> 0
      OR COALESCE(account_cost, 0) <> 0
  );

UPDATE usage_dashboard_daily
SET total_cost_including_zero_output = COALESCE(total_cost, 0),
    actual_cost_including_zero_output = COALESCE(actual_cost, 0),
    account_cost_including_zero_output = COALESCE(account_cost, 0)
WHERE COALESCE(total_cost_including_zero_output, 0) = 0
  AND COALESCE(actual_cost_including_zero_output, 0) = 0
  AND COALESCE(account_cost_including_zero_output, 0) = 0
  AND (
      COALESCE(total_cost, 0) <> 0
      OR COALESCE(actual_cost, 0) <> 0
      OR COALESCE(account_cost, 0) <> 0
  );

-- Recompute hourly costs from retained usage logs. We intentionally update
-- only the cost columns; request/token/latency counters are not part of this
-- reporting migration. The connection used by the application carries the
-- configured PostgreSQL timezone, so this follows the same bucket boundaries
-- as the dashboard aggregation worker.
WITH params AS (
    SELECT
        COALESCE(NULLIF(current_setting('TIMEZONE', TRUE), ''), 'Asia/Shanghai') AS tz,
        MIN(created_at) AS earliest_created_at
    FROM usage_logs
), hourly_usage AS (
    SELECT
        date_trunc('hour', ul.created_at AT TIME ZONE p.tz) AT TIME ZONE p.tz AS bucket_start,
        COALESCE(SUM(CASE WHEN NOT (
            COALESCE(NULLIF(BTRIM(ul.billing_mode), ''), 'token') = 'token'
            AND COALESCE(ul.output_tokens, 0) <= 0
            AND COALESCE(ul.image_count, 0) <= 0
            AND COALESCE(ul.video_count, 0) <= 0
            AND COALESCE(ul.image_input_tokens, 0) <= 0
            AND COALESCE(ul.image_output_tokens, 0) <= 0
        ) THEN COALESCE(ul.total_cost, 0) ELSE 0 END), 0) AS total_cost,
        COALESCE(SUM(CASE WHEN NOT (
            COALESCE(NULLIF(BTRIM(ul.billing_mode), ''), 'token') = 'token'
            AND COALESCE(ul.output_tokens, 0) <= 0
            AND COALESCE(ul.image_count, 0) <= 0
            AND COALESCE(ul.video_count, 0) <= 0
            AND COALESCE(ul.image_input_tokens, 0) <= 0
            AND COALESCE(ul.image_output_tokens, 0) <= 0
        ) THEN COALESCE(ul.actual_cost, 0) ELSE 0 END), 0) AS actual_cost,
        COALESCE(SUM(CASE WHEN NOT (
            COALESCE(NULLIF(BTRIM(ul.billing_mode), ''), 'token') = 'token'
            AND COALESCE(ul.output_tokens, 0) <= 0
            AND COALESCE(ul.image_count, 0) <= 0
            AND COALESCE(ul.video_count, 0) <= 0
            AND COALESCE(ul.image_input_tokens, 0) <= 0
            AND COALESCE(ul.image_output_tokens, 0) <= 0
        ) THEN COALESCE(ul.account_stats_cost, ul.total_cost) * COALESCE(ul.account_rate_multiplier, 1) ELSE 0 END), 0) AS account_cost,
        COALESCE(SUM(ul.total_cost), 0) AS total_cost_including_zero_output,
        COALESCE(SUM(ul.actual_cost), 0) AS actual_cost_including_zero_output,
        COALESCE(SUM(COALESCE(ul.account_stats_cost, ul.total_cost) * COALESCE(ul.account_rate_multiplier, 1)), 0) AS account_cost_including_zero_output
    FROM usage_logs ul
    CROSS JOIN params p
    GROUP BY 1
)
UPDATE usage_dashboard_hourly d
SET total_cost = h.total_cost,
    actual_cost = h.actual_cost,
    account_cost = h.account_cost,
    total_cost_including_zero_output = h.total_cost_including_zero_output,
    actual_cost_including_zero_output = h.actual_cost_including_zero_output,
    account_cost_including_zero_output = h.account_cost_including_zero_output,
    computed_at = NOW()
FROM hourly_usage h
CROSS JOIN params p
WHERE d.bucket_start = h.bucket_start
  -- The first retained local day may be only partially present after cleanup.
  -- Keep its legacy rollup baseline rather than replacing it with a partial sum.
  AND p.earliest_created_at IS NOT NULL
  AND (d.bucket_start AT TIME ZONE p.tz)::date > (p.earliest_created_at AT TIME ZONE p.tz)::date;

-- Daily buckets are derived from hourly buckets, rather than directly from
-- usage_logs, so hours whose logs have already been cleaned up retain the
-- inclusive baseline seeded above.
WITH params AS (
    SELECT
        COALESCE(NULLIF(current_setting('TIMEZONE', TRUE), ''), 'Asia/Shanghai') AS tz,
        MIN(created_at) AS earliest_created_at
    FROM usage_logs
), daily_usage AS (
    SELECT
        (h.bucket_start AT TIME ZONE p.tz)::date AS bucket_date,
        COALESCE(SUM(h.total_cost), 0) AS total_cost,
        COALESCE(SUM(h.actual_cost), 0) AS actual_cost,
        COALESCE(SUM(h.account_cost), 0) AS account_cost,
        COALESCE(SUM(h.total_cost_including_zero_output), 0) AS total_cost_including_zero_output,
        COALESCE(SUM(h.actual_cost_including_zero_output), 0) AS actual_cost_including_zero_output,
        COALESCE(SUM(h.account_cost_including_zero_output), 0) AS account_cost_including_zero_output
    FROM usage_dashboard_hourly h
    CROSS JOIN params p
    GROUP BY 1
)
UPDATE usage_dashboard_daily d
SET total_cost = u.total_cost,
    actual_cost = u.actual_cost,
    account_cost = u.account_cost,
    total_cost_including_zero_output = u.total_cost_including_zero_output,
    actual_cost_including_zero_output = u.actual_cost_including_zero_output,
    account_cost_including_zero_output = u.account_cost_including_zero_output,
    computed_at = NOW()
FROM daily_usage u
CROSS JOIN params p
WHERE d.bucket_date = u.bucket_date
  AND p.earliest_created_at IS NOT NULL
  AND d.bucket_date > (p.earliest_created_at AT TIME ZONE p.tz)::date;
