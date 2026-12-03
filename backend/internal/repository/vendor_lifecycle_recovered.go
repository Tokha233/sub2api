package repository

import (
	"context"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/service"
)

func (r *vendorRepository) GetVendorLifecycleStatsWithFilters(ctx context.Context, vendorID int64, start, end time.Time, filters service.AccountLifecycleFilters) (*service.AccountLifecycleStats, error) {
	if vendorID <= 0 {
		return nil, service.ErrVendorScopeRequired
	}
	filters.VendorID = vendorID
	rows, err := queryAccountLifecycleAnalyticsRows(ctx, r.db, start, end, filters)
	if err != nil {
		return nil, err
	}
	now := time.Now().UTC()
	limit := end
	if limit.IsZero() {
		limit = now
	}
	stats := service.BuildAccountLifecycleAnalytics(rows, limit, now, filters.CostMode)
	return &stats, nil
}
