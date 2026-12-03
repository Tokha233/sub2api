package repository

import (
	"context"
	"database/sql"

	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

// Load health only for proxies referenced by the administrative capacity projection.
func (r *accountRepository) loadCapacityProxyHealth(ctx context.Context, accounts []service.Account) error {
	byID := map[int64][]*service.Proxy{}
	for i := range accounts {
		p := accounts[i].Proxy
		if p != nil {
			byID[p.ID] = append(byID[p.ID], p)
		}
	}
	if len(byID) == 0 || r.sql == nil {
		return nil
	}
	ids := make([]int64, 0, len(byID))
	for id := range byID {
		ids = append(ids, id)
	}
	rows, err := r.sql.QueryContext(ctx, `SELECT proxy_id,health_status,last_failure_at,last_success_at FROM proxy_health WHERE proxy_id = ANY($1)`, pq.Array(ids))
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var id int64
		var status string
		var fail, success sql.NullTime
		if err := rows.Scan(&id, &status, &fail, &success); err != nil {
			return err
		}
		for _, p := range byID[id] {
			p.HealthStatus = status
			if fail.Valid {
				t := fail.Time
				p.LastFailureAt = &t
			}
			if success.Valid {
				t := success.Time
				p.LastSuccessAt = &t
			}
		}
	}
	return rows.Err()
}
