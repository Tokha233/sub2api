package service

import (
	"context"
	"fmt"
	"time"
)

// PoolWindowCosts aggregates an explicit start window across accounts selected by the admin account filter.
func (s *AccountUsageService) PoolWindowCosts(ctx context.Context, ids []int64, start time.Time) (float64, float64, error) {
	reader, ok := s.usageLogRepo.(accountWindowStatsBatchReader)
	if !ok {
		return 0, 0, fmt.Errorf("batch account usage unavailable")
	}
	stats, err := reader.GetAccountWindowStatsBatch(ctx, ids, start)
	if err != nil {
		return 0, 0, err
	}
	var cost, inclusive float64
	for _, id := range ids {
		if v := stats[id]; v != nil {
			cost += v.Cost
			inclusive += v.CostIncludingZeroOutput
		}
	}
	return cost, inclusive, nil
}

func (s *AccountUsageService) PoolOutcomes(ctx context.Context, ids []int64, start, end time.Time) (int64, int64, error) {
	reader, ok := s.usageLogRepo.(interface {
		PoolOutcomes(context.Context, []int64, time.Time, time.Time) (int64, int64, error)
	})
	if !ok {
		return 0, 0, fmt.Errorf("account outcomes unavailable")
	}
	return reader.PoolOutcomes(ctx, ids, start, end)
}
