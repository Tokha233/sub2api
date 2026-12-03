package service

import (
	"context"
	"strings"
	"time"

	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
)

func parseAdminMetricsWindow(value string) (string, time.Duration, bool) {
	switch strings.TrimSpace(value) {
	case "", "24h":
		return "24h", 24 * time.Hour, true
	case "1h":
		return "1h", time.Hour, true
	case "7d":
		return "7d", 7 * 24 * time.Hour, true
	default:
		return "", 0, false
	}
}

func (s *OpsService) GetAdminMetrics(ctx context.Context, value string) (*AdminMetricsResponse, error) {
	window, duration, ok := parseAdminMetricsWindow(value)
	if !ok {
		return nil, infraerrors.BadRequest("INVALID_METRICS_WINDOW", "Invalid window, use 1h, 24h, or 7d")
	}
	if s == nil {
		return nil, infraerrors.ServiceUnavailable("OPS_SERVICE_UNAVAILABLE", "Metrics service not available")
	}
	if err := s.RequireMonitoringEnabled(ctx); err != nil {
		return nil, err
	}
	if s.opsRepo == nil {
		return nil, infraerrors.ServiceUnavailable("OPS_REPO_UNAVAILABLE", "Metrics repository not available")
	}
	until := time.Now().UTC()
	since := until.Add(-duration)
	snap, err := s.opsRepo.GetAdminMetrics(ctx, since, until)
	if err != nil {
		return nil, err
	}
	if snap == nil {
		snap = new(AdminMetricsSnapshot)
	}
	if snap.ErrorRate.ByReason == nil {
		snap.ErrorRate.ByReason = []AdminMetricsErrorReason{}
	}
	if snap.Latency.ByModel == nil {
		snap.Latency.ByModel = []AdminMetricsModelPercentile{}
	}
	if snap.FirstToken.ByModel == nil {
		snap.FirstToken.ByModel = []AdminMetricsModelPercentile{}
	}
	if snap.Volume.ByModel == nil {
		snap.Volume.ByModel = []AdminMetricsVolumeItem{}
	}
	if snap.Volume.ByAccount == nil {
		snap.Volume.ByAccount = []AdminMetricsVolumeItem{}
	}
	return &AdminMetricsResponse{Window: window, Since: since, Until: until, ErrorRate: snap.ErrorRate, Latency: snap.Latency, FirstToken: snap.FirstToken, Volume: snap.Volume}, nil
}
