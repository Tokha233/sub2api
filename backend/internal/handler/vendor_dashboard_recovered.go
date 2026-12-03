package handler

import (
	"context"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/pkg/timezone"
	"github.com/gin-gonic/gin"
)

type vendorDashboardReader interface {
	GetVendorAccountSummaries(context.Context, int64) ([]*model.VendorAccountSummary, error)
	GetVendorDashboardStats(context.Context, int64) (*model.VendorDashboardUsageStats, error)
}

type vendorDashboardCosts struct {
	Cost                           float64 `json:"cost"`
	ActualCost                     float64 `json:"actual_cost"`
	AccountCost                    float64 `json:"account_cost"`
	CostIncludingZeroOutput        float64 `json:"cost_including_zero_output"`
	ActualCostIncludingZeroOutput  float64 `json:"actual_cost_including_zero_output"`
	AccountCostIncludingZeroOutput float64 `json:"account_cost_including_zero_output"`
}
type vendorDashboardPoint struct {
	Date                string `json:"date"`
	Requests            int64  `json:"requests"`
	TotalTokens         int64  `json:"total_tokens"`
	InputTokens         int64  `json:"input_tokens"`
	OutputTokens        int64  `json:"output_tokens"`
	CacheCreationTokens int64  `json:"cache_creation_tokens"`
	CacheReadTokens     int64  `json:"cache_read_tokens"`
	vendorDashboardCosts
}
type vendorDashboardRank struct {
	AccountID   int64  `json:"account_id"`
	Name        string `json:"name"`
	Requests    int64  `json:"requests"`
	TotalTokens int64  `json:"total_tokens"`
	vendorDashboardCosts
}
type vendorDashboardStats struct {
	*model.VendorDashboardUsageStats
	RangeRequests                       int64    `json:"range_requests"`
	RangeTokens                         int64    `json:"range_tokens"`
	RangeCost                           float64  `json:"range_cost"`
	RangeActualCost                     float64  `json:"range_actual_cost"`
	RangeAccountCost                    float64  `json:"range_account_cost"`
	RangeCostIncludingZeroOutput        float64  `json:"range_cost_including_zero_output"`
	RangeActualCostIncludingZeroOutput  float64  `json:"range_actual_cost_including_zero_output"`
	RangeAccountCostIncludingZeroOutput float64  `json:"range_account_cost_including_zero_output"`
	SuccessCount24h                     int64    `json:"success_count_24h"`
	FailureCount24h                     int64    `json:"failure_count_24h"`
	LimitedCount24h                     int64    `json:"limited_count_24h"`
	SuccessRate24h                      *float64 `json:"success_rate_24h"`
	CurrentRPM                          int      `json:"current_rpm"`
	CurrentConcurrency                  int      `json:"current_concurrency"`
	RPMAvailable                        bool     `json:"rpm_available"`
	ConcurrencyAvailable                bool     `json:"concurrency_available"`
}

func vendorDashboardTimeRange(c *gin.Context) (time.Time, time.Time) {
	zone := c.Query("timezone")
	now := timezone.NowInUserLocation(zone)
	start, end := now.Add(-24*time.Hour), now
	if x := strings.TrimSpace(c.Query("start_date")); x != "" {
		if t, hasTime, err := timezone.ParseTimeBoundInUserLocation(x, zone); err == nil {
			start = t
			if !hasTime {
				start = timezone.StartOfDayInUserLocation(t, zone)
			}
		}
	}
	if x := strings.TrimSpace(c.Query("end_date")); x != "" {
		if t, hasTime, err := timezone.ParseTimeBoundInUserLocation(x, zone); err == nil {
			end = t
			if !hasTime {
				end = timezone.StartOfDayInUserLocation(t, zone).Add(24 * time.Hour)
			}
		}
	}
	if !end.After(start) {
		end = start.Add(24 * time.Hour)
	}
	return start, end
}

func (h *VendorPortalHandler) addDashboardRuntime(ctx context.Context, accounts []*model.VendorAccountSummary, stats *vendorDashboardStats) {
	ids := make([]int64, 0, len(accounts))
	for _, a := range accounts {
		if a == nil {
			continue
		}
		ids = append(ids, a.ID)
		stats.SuccessCount24h += a.SuccessCount24h
		stats.FailureCount24h += a.FailureCount24h
		stats.LimitedCount24h += a.LimitedCount24h
	}
	if total := stats.SuccessCount24h + stats.FailureCount24h; total > 0 {
		value := float64(stats.SuccessCount24h) / float64(total)
		stats.SuccessRate24h = &value
	}
	if len(ids) == 0 {
		stats.RPMAvailable = true
		stats.ConcurrencyAvailable = true
		return
	}
	if h.concurrency != nil {
		counts, err := h.concurrency.GetAccountConcurrencyBatch(ctx, ids)
		if err == nil {
			stats.ConcurrencyAvailable = true
			for _, id := range ids {
				stats.CurrentConcurrency += counts[id]
			}
		}
	}
	if h.rpmCache != nil {
		counts, err := h.rpmCache.GetRPMBatch(ctx, ids)
		if err == nil {
			stats.RPMAvailable = true
			for _, id := range ids {
				stats.CurrentRPM += counts[id]
			}
		}
	}
}

func (h *VendorPortalHandler) GetDashboard(c *gin.Context) {
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	since, until := vendorDashboardTimeRange(c)
	ctx := c.Request.Context()
	usage, err := h.vendorService.GetVendorUsageDetails(ctx, vendor.ID, since, until)
	if err != nil {
		response.InternalError(c, "Failed to fetch dashboard")
		return
	}
	reader, ok := h.repo.(vendorDashboardReader)
	if !ok {
		response.InternalError(c, "Failed to fetch dashboard")
		return
	}
	accounts, err := reader.GetVendorAccountSummaries(ctx, vendor.ID)
	if err != nil {
		response.InternalError(c, "Failed to fetch dashboard")
		return
	}
	dashboard, err := reader.GetVendorDashboardStats(ctx, vendor.ID)
	if err != nil {
		dashboard = nil
	}
	stats := vendorDashboardStats{VendorDashboardUsageStats: dashboard}
	h.addDashboardRuntime(ctx, accounts, &stats)
	trend := make([]vendorDashboardPoint, 0)
	ranking := make([]vendorDashboardRank, 0)
	if usage != nil {
		for _, day := range usage.Days {
			if day == nil {
				continue
			}
			stats.RangeRequests += day.Requests
			stats.RangeTokens += day.Tokens
			stats.RangeCost += day.Cost
			stats.RangeActualCost += day.ActualCost
			stats.RangeAccountCost += day.AccountCost
			stats.RangeCostIncludingZeroOutput += day.CostIncludingZeroOutput
			stats.RangeActualCostIncludingZeroOutput += day.ActualCostIncludingZeroOutput
			stats.RangeAccountCostIncludingZeroOutput += day.AccountCostIncludingZeroOutput
			trend = append(trend, vendorDashboardPoint{Date: day.Day, Requests: day.Requests, TotalTokens: day.Tokens, InputTokens: day.InputTokens, OutputTokens: day.OutputTokens, CacheCreationTokens: day.CacheCreationTokens, CacheReadTokens: day.CacheReadTokens, vendorDashboardCosts: vendorDashboardCosts{Cost: day.Cost, ActualCost: day.ActualCost, AccountCost: day.AccountCost, CostIncludingZeroOutput: day.CostIncludingZeroOutput, ActualCostIncludingZeroOutput: day.ActualCostIncludingZeroOutput, AccountCostIncludingZeroOutput: day.AccountCostIncludingZeroOutput}})
		}
		for _, account := range usage.Accounts {
			if account == nil {
				continue
			}
			ranking = append(ranking, vendorDashboardRank{AccountID: account.AccountID, Name: account.Name, Requests: account.Requests, TotalTokens: account.Tokens, vendorDashboardCosts: vendorDashboardCosts{Cost: account.Cost, ActualCost: account.ActualCost, AccountCost: account.AccountCost, CostIncludingZeroOutput: account.CostIncludingZeroOutput, ActualCostIncludingZeroOutput: account.ActualCostIncludingZeroOutput, AccountCostIncludingZeroOutput: account.AccountCostIncludingZeroOutput}})
		}
	}
	models, err := h.vendorService.GetVendorUsageModelStats(ctx, vendor.ID, since, until)
	if err != nil || models == nil {
		models = []*model.VendorUsageModel{}
	}
	var result any = stats
	if dashboard == nil {
		result = vendorFallbackDashboardStats(&stats, accounts, trend, timezone.Now())
	}
	response.Success(c, gin.H{"stats": result, "trend": trend, "models": models, "ranking": ranking})
}

type vendorDashboardFallback struct {
	*vendorDashboardStats
	TotalAccounts                       int     `json:"total_accounts"`
	NormalAccounts                      int     `json:"normal_accounts"`
	ErrorAccounts                       int     `json:"error_accounts"`
	RateLimitAccounts                   int     `json:"ratelimit_accounts"`
	OverloadAccounts                    int     `json:"overload_accounts"`
	TotalRequests                       int64   `json:"total_requests"`
	TotalTokens                         int64   `json:"total_tokens"`
	TotalCost                           float64 `json:"total_cost"`
	TotalActualCost                     float64 `json:"total_actual_cost"`
	TotalAccountCost                    float64 `json:"total_account_cost"`
	TotalCostIncludingZeroOutput        float64 `json:"total_cost_including_zero_output"`
	TotalActualCostIncludingZeroOutput  float64 `json:"total_actual_cost_including_zero_output"`
	TotalAccountCostIncludingZeroOutput float64 `json:"total_account_cost_including_zero_output"`
	TodayRequests                       int64   `json:"today_requests"`
	TodayTokens                         int64   `json:"today_tokens"`
	TodayCost                           float64 `json:"today_cost"`
	TodayActualCost                     float64 `json:"today_actual_cost"`
	TodayAccountCost                    float64 `json:"today_account_cost"`
	TodayCostIncludingZeroOutput        float64 `json:"today_cost_including_zero_output"`
	TodayActualCostIncludingZeroOutput  float64 `json:"today_actual_cost_including_zero_output"`
	TodayAccountCostIncludingZeroOutput float64 `json:"today_account_cost_including_zero_output"`
}

// When the all-time aggregate is unavailable, the deployed dashboard uses the selected range.
func vendorFallbackDashboardStats(stats *vendorDashboardStats, accounts []*model.VendorAccountSummary, trend []vendorDashboardPoint, now time.Time) *vendorDashboardFallback {
	out := &vendorDashboardFallback{vendorDashboardStats: stats, TotalAccounts: len(accounts),
		TotalRequests: stats.RangeRequests, TotalTokens: stats.RangeTokens, TotalCost: stats.RangeCost, TotalActualCost: stats.RangeActualCost, TotalAccountCost: stats.RangeAccountCost,
		TotalCostIncludingZeroOutput: stats.RangeCostIncludingZeroOutput, TotalActualCostIncludingZeroOutput: stats.RangeActualCostIncludingZeroOutput, TotalAccountCostIncludingZeroOutput: stats.RangeAccountCostIncludingZeroOutput}
	today := now.Format(time.DateOnly)
	for _, day := range trend {
		if day.Date == today {
			out.TodayRequests, out.TodayTokens = day.Requests, day.TotalTokens
			out.TodayCost, out.TodayActualCost, out.TodayAccountCost = day.Cost, day.ActualCost, day.AccountCost
			out.TodayCostIncludingZeroOutput, out.TodayActualCostIncludingZeroOutput, out.TodayAccountCostIncludingZeroOutput = day.CostIncludingZeroOutput, day.ActualCostIncludingZeroOutput, day.AccountCostIncludingZeroOutput
		}
	}
	future := func(t *time.Time) bool { return t != nil && now.Before(*t) }
	for _, a := range accounts {
		if a == nil {
			continue
		}
		status := strings.ToLower(strings.TrimSpace(a.Status))
		if status == "error" || strings.TrimSpace(a.ErrorMessage) != "" {
			out.ErrorAccounts++
		}
		limited := strings.Contains(status, "rate") || strings.Contains(status, "limit") || future(a.RateLimitResetAt)
		overloaded := strings.Contains(status, "overload") || strings.Contains(status, "cool") || future(a.OverloadUntil)
		if limited {
			out.RateLimitAccounts++
		}
		if overloaded {
			out.OverloadAccounts++
		}
		if status == "active" && a.Schedulable != nil && *a.Schedulable && !limited && !overloaded && !future(a.TempUnschedulableUntil) {
			out.NormalAccounts++
		}
	}
	return out
}
