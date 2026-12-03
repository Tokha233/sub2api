package service

import (
	"context"
	"errors"
	"time"
)

func (s *VendorService) GetVendorLifecycleStatsWithFilters(ctx context.Context, vendorID int64, start, end time.Time, filters AccountLifecycleFilters) (*AccountLifecycleStats, error) {
	if vendorID <= 0 {
		return nil, ErrVendorScopeRequired
	}
	reader, ok := s.repo.(VendorLifecycleFilteredRepository)
	if !ok {
		return nil, errors.New("filtered vendor lifecycle statistics are unavailable")
	}
	return reader.GetVendorLifecycleStatsWithFilters(ctx, vendorID, start, end, filters)
}
