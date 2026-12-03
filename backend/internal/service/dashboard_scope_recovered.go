package service

import (
	"context"
	"errors"
	"fmt"
	"github.com/Wei-Shaw/sub2api/internal/pkg/usagestats"
	"time"
)

type dashboardScopeOptionReader interface {
	GetDashboardScopeOptions(context.Context, int64) (*usagestats.DashboardScopeOptions, error)
}

func (s *DashboardService) GetDashboardScopeOptions(ctx context.Context, vendorID int64) (*usagestats.DashboardScopeOptions, error) {
	repo, ok := s.usageRepo.(dashboardScopeOptionReader)
	if !ok {
		return nil, errors.New("dashboard scope options are unavailable")
	}
	return repo.GetDashboardScopeOptions(ctx, vendorID)
}

type dashboardScopedStatistics interface {
	GetDashboardStatsWithUsageFilters(context.Context, usagestats.UsageLogFilters) (*usagestats.DashboardStats, error)
}

func (s *DashboardService) GetDashboardStatsWithUsageFilters(ctx context.Context, filters usagestats.UsageLogFilters) (*usagestats.DashboardStats, error) {
	if !filters.AccountScope.HasFilter() && filters.UserID <= 0 {
		return s.GetDashboardStats(ctx)
	}
	repo, ok := s.usageRepo.(dashboardScopedStatistics)
	if !ok {
		return nil, errors.New("scoped dashboard statistics are unavailable")
	}
	return repo.GetDashboardStatsWithUsageFilters(ctx, filters)
}
func (s *DashboardService) GetDashboardStatsWithAccountScope(ctx context.Context, scope usagestats.AccountScope) (*usagestats.DashboardStats, error) {
	return s.GetDashboardStatsWithUsageFilters(ctx, usagestats.UsageLogFilters{AccountScope: scope})
}

func (s *DashboardService) GetUserUsageTrendWithUsageFilters(ctx context.Context, startTime, endTime time.Time, granularity string, limit int, metric string, filters usagestats.UsageLogFilters) ([]usagestats.UserUsageTrendPoint, error) {
	type scopedTrend interface {
		GetUserUsageTrendWithUsageFilters(context.Context, time.Time, time.Time, string, int, string, usagestats.UsageLogFilters) ([]usagestats.UserUsageTrendPoint, error)
	}
	if r, ok := s.usageRepo.(scopedTrend); ok {
		return r.GetUserUsageTrendWithUsageFilters(ctx, startTime, endTime, granularity, limit, metric, filters)
	}
	if filters.UserID > 0 || filters.AccountScope.HasFilter() {
		return nil, fmt.Errorf("scoped user usage trend is unavailable")
	}
	return s.GetUserUsageTrend(ctx, startTime, endTime, granularity, limit, metric)
}

func (s *DashboardService) GetUserSpendingRankingWithUsageFilters(ctx context.Context, startTime, endTime time.Time, limit int, filters usagestats.UsageLogFilters) (*usagestats.UserSpendingRankingResponse, error) {
	type scopedRanking interface {
		GetUserSpendingRankingWithUsageFilters(context.Context, time.Time, time.Time, int, usagestats.UsageLogFilters) (*usagestats.UserSpendingRankingResponse, error)
	}
	if r, ok := s.usageRepo.(scopedRanking); ok {
		return r.GetUserSpendingRankingWithUsageFilters(ctx, startTime, endTime, limit, filters)
	}
	if filters.UserID > 0 || filters.AccountScope.HasFilter() {
		return nil, fmt.Errorf("scoped user spending ranking is unavailable")
	}
	return s.GetUserSpendingRanking(ctx, startTime, endTime, limit)
}
