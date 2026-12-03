package admin

import (
	"context"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/pkg/timezone"
	"github.com/gin-gonic/gin"
)

type accountPoolSummary struct {
	model.AccountPoolSummary
	TodayUsageAvailable  bool `json:"today_usage_available"`
	Last7dUsageAvailable bool `json:"last7d_usage_available"`
}

func (h *AccountHandler) PoolSummary(c *gin.Context) {
	filters, err := parseAccountListFilters(c)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	ctx := c.Request.Context()
	accounts, err := h.listAllAccountsWithCanonicalFilters(ctx, filters)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	now := time.Now()
	result := accountPoolSummary{TodayUsageAvailable: true, Last7dUsageAvailable: true}
	result.UsageAvailable = true
	result.SetRPMWindow(now.UTC())
	result.Total = len(accounts)
	ids := make([]int64, 0, len(accounts))
	for i := range accounts {
		a := &accounts[i]
		ids = append(ids, a.ID)
		if a.IsSchedulable() {
			result.Available++
		}
		if a.Status == "error" {
			result.Error++
		}
		if (a.RateLimitResetAt != nil && a.RateLimitResetAt.After(now)) || (a.OverloadUntil != nil && a.OverloadUntil.After(now)) || (a.TempUnschedulableUntil != nil && a.TempUnschedulableUntil.After(now)) {
			result.Cooling++
		}
		result.DailyQuotaTotal += a.GetQuotaDailyLimit()
		result.WeeklyQuotaTotal += a.GetQuotaWeeklyLimit()
	}
	if len(ids) == 0 {
		result.CurrentRPM = new(int)
		result.RPMAvailable = true
		result.ConcurrencyAvailable = true
		response.Success(c, result)
		return
	}
	if h.concurrencyService != nil {
		if m, e := h.concurrencyService.GetAccountConcurrencyBatch(ctx, ids); e == nil {
			result.ConcurrencyAvailable = true
			for _, n := range m {
				result.CurrentConcurrency += n
			}
		}
	}
	if h.rpmCache != nil {
		observed := now
		var counts map[int64]int
		if cache, ok := h.rpmCache.(interface {
			GetRPMBatchObserved(context.Context, []int64) (map[int64]int, time.Time, error)
		}); ok {
			counts, observed, err = cache.GetRPMBatchObserved(ctx, ids)
			if err == nil {
				result.SetRPMWindow(observed.UTC())
			}
		} else {
			counts, err = h.rpmCache.GetRPMBatch(ctx, ids)
		}
		if err == nil {
			var sum int
			persisted, _ := h.accountUsageService.PoolMinuteCounts(ctx, ids, observed)
			for _, id := range ids {
				sum += max(counts[id], persisted[id])
			}
			result.CurrentRPM = &sum
			result.RPMAvailable = true
		}
	}
	result.TodayCostTotal, result.TodayCostIncludingZeroOutputTotal, err = h.accountUsageService.PoolWindowCosts(ctx, ids, timezone.StartOfDay(now))
	result.TodayUsageAvailable = err == nil
	result.Last7dCostTotal, result.Last7dCostIncludingZeroOutputTotal, err = h.accountUsageService.PoolWindowCosts(ctx, ids, now.Add(-7*24*time.Hour))
	result.Last7dUsageAvailable = err == nil
	result.UsageAvailable = result.TodayUsageAvailable && result.Last7dUsageAvailable
	if result.TodayUsageAvailable || result.Last7dUsageAvailable {
		observed := time.Now().UTC()
		result.UsageObservedAt = &observed
	}
	result.SuccessCount24h, result.FailureCount24h, err = h.accountUsageService.PoolOutcomes(ctx, ids, now.Add(-24*time.Hour), now)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	result.SetSuccessRate()
	response.Success(c, result)
}
