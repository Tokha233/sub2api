package repository

import (
	"context"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

func (r *vendorRepository) GetVendorProxySummaries(ctx context.Context, vendorID int64) ([]*model.VendorProxySummary, error) {
	return r.proxySummaries(ctx, vendorID, true)
}
func (r *vendorRepository) GetVendorProxyCatalog(ctx context.Context, vendorID int64) ([]*model.VendorProxySummary, error) {
	return r.proxySummaries(ctx, vendorID, false)
}
func (r *vendorRepository) proxySummaries(ctx context.Context, vendorID int64, ownedOnly bool) ([]*model.VendorProxySummary, error) {
	scope := ""
	if ownedOnly {
		scope = ` AND EXISTS (SELECT 1 FROM vendor_proxy_ownership o WHERE o.vendor_id=$1 AND o.proxy_id=p.id)`
	}
	rows, err := r.db.QueryContext(ctx, `WITH proxy_stats AS (
			SELECT a.proxy_id,
				COUNT(DISTINCT a.id) AS account_count
			FROM accounts a
			JOIN vendor_account_bindings vab ON vab.vendor_id = $1 AND vab.account_id = a.id
			WHERE a.proxy_id IS NOT NULL AND a.deleted_at IS NULL
			GROUP BY a.proxy_id
		), host_bans AS (
			SELECT a.proxy_id,
				COUNT(DISTINCT a.id) FILTER (WHERE a.status IN ('disabled', 'error')) AS banned_account_count
			FROM accounts a
			JOIN vendor_account_bindings vab ON vab.vendor_id = $1 AND vab.account_id = a.id
			WHERE a.proxy_id IS NOT NULL AND a.deleted_at IS NULL
			GROUP BY a.proxy_id
		)
		SELECT p.id, p.name, p.protocol, p.host, p.port, p.status,
			p.created_at, p.updated_at,
			p.expires_at, p.expiry_warn_days,
			COALESCE(ps.account_count, 0) AS account_count,
			COALESCE(hb.banned_account_count, 0) AS banned_account_count,
			COALESCE(NULLIF(ph.health_status, ''), 'unknown') AS health_status,
			COALESCE(ph.health_reason, '') AS health_reason,
			COALESCE(ph.consecutive_failures, 0) AS consecutive_failures,
			COALESCE(ph.consecutive_successes, 0) AS consecutive_successes,
			ph.last_failure_at, ph.last_success_at, ph.last_probe_at,
			ph.next_probe_at, ph.frozen_at, COALESCE(ph.freeze_source, '') AS freeze_source
		FROM proxies p
		LEFT JOIN proxy_stats ps ON ps.proxy_id = p.id
		LEFT JOIN host_bans hb ON hb.proxy_id = p.id
		LEFT JOIN proxy_health ph ON ph.proxy_id = p.id
		WHERE p.deleted_at IS NULL`+scope+` ORDER BY p.id ASC`, vendorID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []*model.VendorProxySummary
	for rows.Next() {
		var p model.VendorProxySummary
		if err := rows.Scan(&p.ID, &p.Name, &p.Protocol, &p.Host, &p.Port, &p.Status, &p.CreatedAt, &p.UpdatedAt, &p.ExpiresAt, &p.ExpiryWarnDays, &p.AccountCount, &p.BannedAccountCount, &p.HealthStatus, &p.HealthReason, &p.ConsecutiveFailures, &p.ConsecutiveSuccesses, &p.LastFailureAt, &p.LastSuccessAt, &p.LastProbeAt, &p.NextProbeAt, &p.FrozenAt, &p.FreezeSource); err != nil {
			return nil, err
		}
		p.HasBannedAccount = p.BannedAccountCount > 0
		out = append(out, &p)
	}
	return out, rows.Err()
}
