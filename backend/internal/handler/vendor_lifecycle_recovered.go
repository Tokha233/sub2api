package handler

import (
	"errors"
	"fmt"
	"strconv"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/pkg/timezone"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func vendorLifecycleTimeRange(c *gin.Context) (string, time.Time, time.Time, error) {
	period := strings.ToLower(strings.TrimSpace(c.DefaultQuery("range", "all")))
	var zero time.Time
	now := timezone.Now()
	switch period {
	case "", "all":
		return "all", zero, zero, nil
	case "7d":
		return period, now.AddDate(0, 0, -7), now, nil
	case "30d":
		return period, now.AddDate(0, 0, -30), now, nil
	case "custom":
		start, err := time.Parse(time.RFC3339Nano, strings.TrimSpace(c.Query("start")))
		if err != nil {
			return "", zero, zero, errors.New("start and end are required when range=custom")
		}
		end, err := time.Parse(time.RFC3339Nano, strings.TrimSpace(c.Query("end")))
		if err != nil {
			return "", zero, zero, errors.New("start and end are required when range=custom")
		}
		if !end.After(start) {
			return "", zero, zero, errors.New("end must be after start")
		}
		return period, start, end, nil
	default:
		return "", zero, zero, fmt.Errorf("unsupported time range %q: use all, 7d, 30d, or custom", period)
	}
}

func parseVendorAccountLifecycleFilters(c *gin.Context) (service.AccountLifecycleFilters, error) {
	f := service.AccountLifecycleFilters{Platform: strings.TrimSpace(c.Query("platform")), Type: strings.TrimSpace(c.Query("type")), Status: strings.TrimSpace(c.Query("status")), Search: strings.TrimSpace(c.Query("search")), CostMode: service.AccountLifecycleCostMode(strings.TrimSpace(c.DefaultQuery("cost_mode", "billable")))}
	if f.Search == "" {
		f.Search = vendorAccountSearchQuery(c)
	}
	if f.CostMode != "billable" && f.CostMode != "inclusive" {
		return f, errors.New("cost_mode must be billable or inclusive")
	}
	if strings.TrimSpace(c.Query("vendor_id")) != "" {
		return f, errors.New("vendor_id is not available in vendor scope")
	}
	if s := strings.TrimSpace(c.Query("group_id")); s != "" {
		id, err := strconv.ParseInt(s, 10, 64)
		if err != nil || id <= 0 {
			return f, errors.New("group_id must be a positive integer")
		}
		f.GroupID = id
	}
	readCost := func(key string) (*float64, error) {
		raw := strings.TrimSpace(c.Query(key))
		if raw == "" {
			return nil, nil
		}
		value, err := strconv.ParseFloat(raw, 64)
		if err != nil || value < 0 {
			return nil, fmt.Errorf("%s must be a non-negative number", key)
		}
		return &value, nil
	}
	var err error
	if f.MinCost, err = readCost("min_cost"); err != nil {
		return f, err
	}
	if f.MaxCost, err = readCost("max_cost"); err != nil {
		return f, err
	}
	if f.MinCost != nil && f.MaxCost != nil && *f.MinCost > *f.MaxCost {
		return f, errors.New("min_cost must be less than or equal to max_cost")
	}
	return f, nil
}

func vendorLifecycleSummaryFromStats(period string, start, end time.Time, stats *service.AccountLifecycleStats) vendorLifecycleSummaryResponse {
	out := vendorLifecycleSummaryResponse{
		Range: period, Total: stats.TotalCreated, Healthy: max(0, stats.TotalCreated-stats.TotalBanned), HardFailed: stats.TotalBanned,
		AverageAgeHours: stats.AvgLifespanHours, TotalCreated: stats.TotalCreated, TotalBanned: stats.TotalBanned,
		AvgSurvivalHours: stats.AvgSurvivalHours, SurvivalSampleSize: stats.SurvivalSampleSize, AvgFirstRLHours: stats.AvgFirstRLHours, FirstRLSampleSize: stats.FirstRLSampleSize,
		AvgRecoveryHours: stats.AvgRecoveryHours, RecoverySampleSize: stats.RecoverySampleSize, RecoveryRate: stats.RecoveryRate, RecoveredCount: stats.RecoveredCount,
		ByGroup: stats.ByGroup, CostMode: stats.CostMode, TotalCost: stats.TotalCost, TotalCostIncludingZeroOutput: stats.TotalCostIncludingZeroOutput,
		AverageCostPerAccount: stats.AverageCostPerAccount, AvgLifespanHours: stats.AvgLifespanHours, LifespanSampleSize: stats.LifespanSampleSize,
		CostDistribution: stats.CostDistribution, SurvivalDistribution: stats.SurvivalDistribution, ByVendor: stats.ByVendor,
	}
	if !start.IsZero() {
		out.StartAt = &start
	}
	if !end.IsZero() {
		out.EndAt = &end
	}
	return out
}

func (h *VendorPortalHandler) GetLifecycleSummary(c *gin.Context) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	period, start, end, err := vendorLifecycleTimeRange(c)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	f, err := parseVendorAccountLifecycleFilters(c)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	stats, err := h.vendorService.GetVendorLifecycleStatsWithFilters(c.Request.Context(), v.ID, start, end, f)
	if err != nil || stats == nil {
		response.InternalError(c, "Failed to fetch vendor lifecycle analytics")
		return
	}
	response.Success(c, vendorLifecycleSummaryFromStats(period, start, end, stats))
}
