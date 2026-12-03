package service

import (
	"context"
	"errors"
	"time"
)

func (s *OpsService) GetVendorMetrics(ctx context.Context, vendorID int64, since, until time.Time) (*AdminMetricsSnapshot, error) {
	if s == nil || s.opsRepo == nil {
		return nil, errors.New("metrics repository not available")
	}
	if vendorID <= 0 {
		return nil, errors.New("vendor scope is required")
	}
	if !until.After(since) {
		return nil, errors.New("invalid metrics time range")
	}
	reader, ok := s.opsRepo.(VendorMetricsRepository)
	if !ok {
		return nil, errors.New("vendor metrics repository is not available")
	}
	snapshot, err := reader.GetVendorMetrics(ctx, vendorID, since, until)
	if err != nil {
		return nil, err
	}
	if snapshot == nil {
		snapshot = new(AdminMetricsSnapshot)
	}
	if snapshot.ErrorRate.ByReason == nil {
		snapshot.ErrorRate.ByReason = []AdminMetricsErrorReason{}
	}
	if snapshot.Latency.ByModel == nil {
		snapshot.Latency.ByModel = []AdminMetricsModelPercentile{}
	}
	if snapshot.FirstToken.ByModel == nil {
		snapshot.FirstToken.ByModel = []AdminMetricsModelPercentile{}
	}
	if snapshot.Volume.ByModel == nil {
		snapshot.Volume.ByModel = []AdminMetricsVolumeItem{}
	}
	if snapshot.Volume.ByAccount == nil {
		snapshot.Volume.ByAccount = []AdminMetricsVolumeItem{}
	}
	return snapshot, nil
}
