package repository

import (
	"context"
	"database/sql"
	"fmt"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/service"
)

const vendorMetricsSummarySQL = `
WITH successful_requests AS (
  SELECT
    COUNT(*) AS ok,
    percentile_cont(0.50) WITHIN GROUP (ORDER BY ul.duration_ms) FILTER (WHERE ul.duration_ms IS NOT NULL) AS latency_p50,
    percentile_cont(0.95) WITHIN GROUP (ORDER BY ul.duration_ms) FILTER (WHERE ul.duration_ms IS NOT NULL) AS latency_p95,
    COUNT(ul.duration_ms) AS latency_n,
    percentile_cont(0.50) WITHIN GROUP (ORDER BY ul.first_token_ms) FILTER (WHERE ul.stream = TRUE AND ul.first_token_ms IS NOT NULL) AS first_token_p50,
    percentile_cont(0.95) WITHIN GROUP (ORDER BY ul.first_token_ms) FILTER (WHERE ul.stream = TRUE AND ul.first_token_ms IS NOT NULL) AS first_token_p95,
    COUNT(ul.first_token_ms) FILTER (WHERE ul.stream = TRUE) AS first_token_n
  FROM usage_logs ul
  WHERE ul.created_at >= $1 AND ul.created_at < $2
    AND EXISTS (SELECT 1 FROM vendor_account_bindings vab WHERE vab.vendor_id = $3 AND vab.account_id = ul.account_id)
), failed_requests AS (
  SELECT
    COUNT(*) FILTER (
      WHERE LOWER(COALESCE(el.error_source, '')) <> 'upstream_http'
    ) AS gateway,
    COUNT(*) FILTER (
      WHERE LOWER(COALESCE(el.error_source, '')) = 'upstream_http'
    ) AS upstream
  FROM ops_error_logs el
  WHERE el.created_at >= $1 AND el.created_at < $2
    AND (COALESCE(el.status_code, 0) >= 400 OR el.error_type = 'cyber_policy')
    AND COALESCE(el.is_count_tokens, FALSE) = FALSE
    AND EXISTS (SELECT 1 FROM vendor_account_bindings vab WHERE vab.vendor_id = $3 AND vab.account_id = el.account_id)
)
SELECT
  successful_requests.ok,
  successful_requests.latency_p50,
  successful_requests.latency_p95,
  successful_requests.latency_n,
  successful_requests.first_token_p50,
  successful_requests.first_token_p95,
  successful_requests.first_token_n,
  failed_requests.gateway,
  failed_requests.upstream
FROM successful_requests CROSS JOIN failed_requests`

const vendorMetricsModelsSQL = `
WITH model_samples AS (
  SELECT
    COALESCE(NULLIF(TRIM(ul.requested_model), ''), NULLIF(TRIM(ul.model), ''), 'unknown') AS model,
    ul.duration_ms,
    ul.first_token_ms,
    ul.stream
  FROM usage_logs ul
  WHERE ul.created_at >= $1 AND ul.created_at < $2
    AND EXISTS (SELECT 1 FROM vendor_account_bindings vab WHERE vab.vendor_id = $3 AND vab.account_id = ul.account_id)
)
SELECT
  model,
  percentile_cont(0.50) WITHIN GROUP (ORDER BY duration_ms) FILTER (WHERE duration_ms IS NOT NULL) AS latency_p50,
  percentile_cont(0.95) WITHIN GROUP (ORDER BY duration_ms) FILTER (WHERE duration_ms IS NOT NULL) AS latency_p95,
  COUNT(duration_ms) AS n,
  percentile_cont(0.50) WITHIN GROUP (ORDER BY first_token_ms) FILTER (WHERE stream = TRUE AND first_token_ms IS NOT NULL) AS first_token_p50,
  percentile_cont(0.95) WITHIN GROUP (ORDER BY first_token_ms) FILTER (WHERE stream = TRUE AND first_token_ms IS NOT NULL) AS first_token_p95,
  COUNT(first_token_ms) FILTER (WHERE stream = TRUE) AS first_token_n
FROM model_samples
GROUP BY model
ORDER BY n DESC, model ASC`

const vendorMetricsModelVolumeSQL = `
WITH request_volume AS (
  SELECT COALESCE(NULLIF(TRIM(ul.requested_model), ''), NULLIF(TRIM(ul.model), ''), 'unknown') AS label, COUNT(*) AS n
  FROM usage_logs ul
  WHERE ul.created_at >= $1 AND ul.created_at < $2
    AND EXISTS (SELECT 1 FROM vendor_account_bindings vab WHERE vab.vendor_id = $5 AND vab.account_id = ul.account_id)
  GROUP BY 1
  UNION ALL
  SELECT COALESCE(NULLIF(TRIM(el.requested_model), ''), NULLIF(TRIM(el.model), ''), 'unknown') AS label, COUNT(*) AS n
  FROM ops_error_logs el
  WHERE el.created_at >= $3 AND el.created_at < $4
    AND (COALESCE(el.status_code, 0) >= 400 OR el.error_type = 'cyber_policy')
    AND COALESCE(el.is_count_tokens, FALSE) = FALSE
    AND EXISTS (SELECT 1 FROM vendor_account_bindings vab WHERE vab.vendor_id = $5 AND vab.account_id = el.account_id)
  GROUP BY 1
)
SELECT label, SUM(n)::bigint AS n
FROM request_volume
GROUP BY label
ORDER BY n DESC, label ASC`

const vendorMetricsAccountVolumeSQL = `
SELECT '#' || a.id::text || COALESCE(' ' || NULLIF(TRIM(a.name), ''), '') AS label, COUNT(*) AS n
FROM usage_logs ul
JOIN accounts a ON a.id = ul.account_id AND a.deleted_at IS NULL
WHERE ul.created_at >= $1 AND ul.created_at < $2
  AND LOWER(a.type) IN ('oauth', 'setup_token')
  AND EXISTS (SELECT 1 FROM vendor_account_bindings vab WHERE vab.vendor_id = $3 AND vab.account_id = ul.account_id)
GROUP BY a.id, a.name
ORDER BY n DESC, label ASC`

const vendorMetricsReasonsSQL = `
WITH intercept_reasons AS (
  SELECT
    COALESCE(NULLIF(TRIM(el.error_type), ''), NULLIF(TRIM(el.error_message), ''), 'unknown') AS reason,
    CASE WHEN LOWER(COALESCE(el.error_source, '')) = 'upstream_http' THEN 'up' ELSE 'gw' END AS source
  FROM ops_error_logs el
  WHERE el.created_at >= $1 AND el.created_at < $2
    AND (COALESCE(el.status_code, 0) >= 400 OR el.error_type = 'cyber_policy')
    AND COALESCE(el.is_count_tokens, FALSE) = FALSE
    AND EXISTS (SELECT 1 FROM vendor_account_bindings vab WHERE vab.vendor_id = $3 AND vab.account_id = el.account_id)
)
SELECT reason, source, COUNT(*) AS n
FROM intercept_reasons
GROUP BY reason, source
ORDER BY n DESC, reason ASC
LIMIT 12`

func (r *opsRepository) queryVendorMetricsSummary(ctx context.Context, vendorID int64, since, until time.Time, s *service.AdminMetricsSnapshot) error {
	var p50, p95, f50, f95 sql.NullFloat64
	err := r.db.QueryRowContext(ctx, vendorMetricsSummarySQL, since, until, vendorID).Scan(&s.ErrorRate.OK, &p50, &p95, &s.Latency.N, &f50, &f95, &s.FirstToken.N, &s.ErrorRate.Gateway, &s.ErrorRate.Upstream)
	if err != nil {
		return err
	}
	rates := &s.ErrorRate
	rates.Total = rates.OK + rates.Gateway + rates.Upstream
	if rates.Total > 0 {
		rates.GatewayRate = float64(rates.Gateway) / float64(rates.Total)
		rates.UpstreamRate = float64(rates.Upstream) / float64(rates.Total)
	}
	s.Latency.P50, s.Latency.P95 = adminMetricsRounded(p50), adminMetricsRounded(p95)
	s.FirstToken.P50, s.FirstToken.P95 = adminMetricsRounded(f50), adminMetricsRounded(f95)
	return nil
}

func (r *opsRepository) queryVendorMetricsModels(ctx context.Context, vendorID int64, since, until time.Time, s *service.AdminMetricsSnapshot) error {
	rows, err := r.db.QueryContext(ctx, vendorMetricsModelsSQL, since, until, vendorID)
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var name string
		var p50, p95, f50, f95 sql.NullFloat64
		var n, fn int64
		if err := rows.Scan(&name, &p50, &p95, &n, &f50, &f95, &fn); err != nil {
			return err
		}
		if n > 0 {
			s.Latency.ByModel = append(s.Latency.ByModel, service.AdminMetricsModelPercentile{Model: name, P50: adminMetricsRounded(p50), P95: adminMetricsRounded(p95), N: n})
		}
		if fn > 0 {
			s.FirstToken.ByModel = append(s.FirstToken.ByModel, service.AdminMetricsModelPercentile{Model: name, P50: adminMetricsRounded(f50), P95: adminMetricsRounded(f95), N: fn})
		}
	}
	return rows.Err()
}

func (r *opsRepository) queryVendorMetricsReasons(ctx context.Context, vendorID int64, since, until time.Time) ([]service.AdminMetricsErrorReason, error) {
	rows, err := r.db.QueryContext(ctx, vendorMetricsReasonsSQL, since, until, vendorID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	items := []service.AdminMetricsErrorReason{}
	for rows.Next() {
		var v service.AdminMetricsErrorReason
		if err := rows.Scan(&v.Reason, &v.Source, &v.N); err != nil {
			return nil, err
		}
		items = append(items, v)
	}
	return items, rows.Err()
}

func (r *opsRepository) GetVendorMetrics(ctx context.Context, vendorID int64, since, until time.Time) (*service.AdminMetricsSnapshot, error) {
	if r == nil || r.db == nil {
		return nil, fmt.Errorf("nil ops repository")
	}
	if vendorID <= 0 {
		return nil, fmt.Errorf("vendor scope is required")
	}
	if !until.After(since) {
		return nil, fmt.Errorf("invalid metrics time range")
	}
	snapshot := new(service.AdminMetricsSnapshot)
	if err := r.queryVendorMetricsSummary(ctx, vendorID, since, until, snapshot); err != nil {
		return nil, err
	}
	if err := r.queryVendorMetricsModels(ctx, vendorID, since, until, snapshot); err != nil {
		return nil, err
	}
	var err error
	if snapshot.Volume.ByModel, err = r.queryAdminMetricsVolume(ctx, vendorMetricsModelVolumeSQL, since, until, since, until, vendorID); err != nil {
		return nil, err
	}
	if snapshot.Volume.ByAccount, err = r.queryAdminMetricsVolume(ctx, vendorMetricsAccountVolumeSQL, since, until, vendorID); err != nil {
		return nil, err
	}
	if snapshot.ErrorRate.ByReason, err = r.queryVendorMetricsReasons(ctx, vendorID, since, until); err != nil {
		return nil, err
	}
	return snapshot, nil
}
