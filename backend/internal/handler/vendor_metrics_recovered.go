package handler

import (
	"errors"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/pkg/timezone"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func vendorMetricsTimeRange(c *gin.Context) (string, time.Time, time.Time, error) {
	var zero time.Time
	startText, endText := strings.TrimSpace(c.Query("start_time")), strings.TrimSpace(c.Query("end_time"))
	if startText != "" || endText != "" {
		if startText == "" || endText == "" {
			return "", zero, zero, errors.New("start_time and end_time must be provided together")
		}
		start, err := time.Parse(time.RFC3339Nano, startText)
		if err != nil {
			return "", zero, zero, errors.New("invalid start_time")
		}
		end, err := time.Parse(time.RFC3339Nano, endText)
		if err != nil {
			return "", zero, zero, errors.New("invalid end_time")
		}
		if !end.After(start) {
			return "", zero, zero, errors.New("end_time must be after start_time")
		}
		return "custom", start, end, nil
	}
	end := timezone.Now()
	switch strings.ToLower(strings.TrimSpace(c.DefaultQuery("window", "24h"))) {
	case "1h":
		return "1h", end.Add(-time.Hour), end, nil
	case "24h", "1d":
		return "24h", end.Add(-24 * time.Hour), end, nil
	case "7d":
		return "7d", end.AddDate(0, 0, -7), end, nil
	default:
		return "", zero, zero, errors.New("invalid window, use 1h, 24h, or 7d")
	}
}

func (h *VendorPortalHandler) GetMetrics(c *gin.Context) {
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	window, start, end, err := vendorMetricsTimeRange(c)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	ctx := c.Request.Context()
	usage, err := h.vendorService.GetVendorUsageDetails(ctx, vendor.ID, start, end)
	if err != nil {
		response.InternalError(c, "Failed to fetch vendor metrics")
		return
	}
	result := vendorMetricsResponse{Window: window, StartAt: start, EndAt: end}
	if usage != nil {
		result.AccountCount = int64(len(usage.Accounts))
		for _, day := range usage.Days {
			if day == nil {
				continue
			}
			result.SuccessCount += day.Requests
			result.TotalTokens += day.Tokens
			result.TotalCost += day.Cost
			result.ObservedCost += day.CostIncludingZeroOutput
		}
	}
	result.RequestCount = result.SuccessCount
	if snap, err := h.opsService.GetVendorMetrics(ctx, vendor.ID, start, end); err == nil && snap != nil {
		result.ErrorsAvailable = true
		result.SuccessCount = snap.ErrorRate.OK
		result.FailureCount = snap.ErrorRate.Gateway + snap.ErrorRate.Upstream
		result.RequestCount = snap.ErrorRate.Total
		if result.RequestCount > 0 {
			result.ErrorRate = float64(result.FailureCount) / float64(result.RequestCount)
		}
		result.Details = &service.AdminMetricsResponse{Window: window, Since: start, Until: end, ErrorRate: snap.ErrorRate, Latency: snap.Latency, FirstToken: snap.FirstToken, Volume: snap.Volume}
	}
	if !result.ErrorsAvailable && h.opsService != nil {
		logs, err := h.opsService.GetErrorLogs(ctx, &service.OpsErrorLogFilter{
			StartTime: &start, EndTime: &end, VendorID: &vendor.ID, View: "all", Page: 1, PageSize: 1,
		})
		if err == nil && logs != nil {
			result.FailureCount = int64(logs.Total)
			result.ErrorsAvailable = true
		}
		result.RequestCount = result.SuccessCount + result.FailureCount
		if result.RequestCount > 0 {
			result.ErrorRate = float64(result.FailureCount) / float64(result.RequestCount)
		}
	}
	response.Success(c, result)
}
