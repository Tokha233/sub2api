package repository

import (
	"context"

	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

func (r *proxyRepository) ProxySummarySnapshot(ctx context.Context) ([]service.Proxy, map[int64]int64, error) {
	proxies, err := r.ListAllForFallback(ctx)
	if err != nil {
		return nil, nil, err
	}
	counts, err := r.GetAccountCountsForProxies(ctx)
	return proxies, counts, err
}

func (r *proxyRepository) hydrateProxyHealth(ctx context.Context, proxies []service.Proxy) error {
	byID := make(map[int64]*service.Proxy, len(proxies))
	for i := range proxies {
		byID[proxies[i].ID] = &proxies[i]
	}
	return hydrateProxyHealth(ctx, r.sql, byID)
}

func hydrateProxyHealth(ctx context.Context, db sqlExecutor, byID map[int64]*service.Proxy) error {
	if len(byID) == 0 {
		return nil
	}
	ids := make([]int64, 0, len(byID))
	for id, p := range byID {
		if p.HealthStatus == "" {
			p.HealthStatus = "healthy"
		}
		ids = append(ids, id)
	}
	rows, err := db.QueryContext(ctx, `SELECT proxy_id, health_status, health_reason, consecutive_failures, consecutive_successes,
	       last_failure_at, last_success_at, last_probe_at, next_probe_at,
	       frozen_at, freeze_source
	FROM proxy_health
	WHERE proxy_id = ANY($1)`, pq.Array(ids))
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var p service.Proxy
		if err = rows.Scan(&p.ID, &p.HealthStatus, &p.HealthReason, &p.ConsecutiveFailures, &p.ConsecutiveSuccesses, &p.LastFailureAt, &p.LastSuccessAt, &p.LastProbeAt, &p.NextProbeAt, &p.FrozenAt, &p.FreezeSource); err != nil {
			return err
		}
		dest := byID[p.ID]
		if dest == nil {
			continue
		}
		if p.HealthStatus != "" {
			dest.HealthStatus = p.HealthStatus
		}
		dest.HealthReason = p.HealthReason
		dest.ConsecutiveFailures = p.ConsecutiveFailures
		dest.ConsecutiveSuccesses = p.ConsecutiveSuccesses
		dest.LastFailureAt = p.LastFailureAt
		dest.LastSuccessAt = p.LastSuccessAt
		dest.LastProbeAt = p.LastProbeAt
		dest.NextProbeAt = p.NextProbeAt
		dest.FrozenAt = p.FrozenAt
		dest.FreezeSource = p.FreezeSource
	}
	return rows.Err()
}
