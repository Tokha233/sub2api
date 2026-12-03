package handler

import (
	"context"
	"sort"
	"strconv"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/pkg/timezone"
	"github.com/gin-gonic/gin"
)

func matchesVendorPoolSearch(a *model.VendorAccountSummary, query string) bool {
	if query == "" {
		return true
	}
	fields := []string{strconv.FormatInt(a.ID, 10), a.Name, a.Platform, a.Type, a.Protocol, a.Status, a.ErrorMessage, a.OwnerUsername}
	if a.OwnerVendorID != nil {
		fields = append(fields, strconv.FormatInt(*a.OwnerVendorID, 10), "供应商", "vendor")
	} else {
		fields = append(fields, "平台", "管理员", "platform", "admin")
	}
	for _, value := range fields {
		if strings.Contains(normalizeVendorSearchText(value), query) {
			return true
		}
	}
	return false
}

func vendorPoolCooling(a *model.VendorAccountSummary, status string, now time.Time) bool {
	for _, until := range []*time.Time{a.RateLimitResetAt, a.OverloadUntil, a.TempUnschedulableUntil} {
		if until != nil && now.Before(*until) {
			return true
		}
	}
	return (strings.Contains(status, "rate") && strings.Contains(status, "limit")) || strings.Contains(status, "overload") || strings.Contains(status, "cool")
}

func vendorPoolOptions(values map[string]bool) []string {
	options := make([]string, 0, len(values))
	for v := range values {
		if v != "" {
			options = append(options, v)
		}
	}
	sort.Strings(options)
	return options
}

func (h *VendorPortalHandler) GetPoolSummary(c *gin.Context) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	ctx := c.Request.Context()
	reader, ok := h.repo.(interface {
		VendorPoolAccounts(context.Context, int64, time.Time) ([]*model.VendorAccountSummary, error)
	})
	if !ok {
		response.InternalError(c, "Failed to fetch account pool summary")
		return
	}
	rows, err := reader.VendorPoolAccounts(ctx, v.ID, timezone.Now())
	if err != nil {
		response.InternalError(c, "Failed to fetch account pool summary")
		return
	}
	query := vendorAccountSearchQuery(c)
	accounts := rows[:0]
	for _, a := range rows {
		if matchesVendorPoolSearch(a, query) {
			accounts = append(accounts, a)
		}
	}
	h.enrichVendorAccountRuntime(ctx, accounts)
	now := timezone.Now()
	var result vendorPoolSummaryResponse
	result.SetRPMWindow(now)
	result.Total = len(accounts)
	result.ConcurrencyAvailable = true
	result.RPMAvailable = true
	platforms, types, statuses, protocols := map[string]bool{}, map[string]bool{}, map[string]bool{}, map[string]bool{}
	var rpm int
	for _, a := range accounts {
		platforms[strings.ToLower(strings.TrimSpace(a.Platform))] = true
		types[strings.ToLower(strings.TrimSpace(a.Type))] = true
		statuses[strings.ToLower(strings.TrimSpace(a.Status))] = true
		protocols[strings.ToLower(strings.TrimSpace(a.Protocol))] = true
		status := strings.ToLower(strings.TrimSpace(a.Status))
		hasError := status == "error" || strings.TrimSpace(a.ErrorMessage) != ""
		cooling := vendorPoolCooling(a, status, now)
		if hasError {
			result.Error++
		}
		if cooling {
			result.Cooling++
		}
		if status == "active" && a.Schedulable != nil && *a.Schedulable && !hasError && !cooling {
			result.Available++
		}
		result.SuccessCount24h += a.SuccessCount24h
		result.FailureCount24h += a.FailureCount24h
		if a.CurrentConcurrency != nil {
			result.CurrentConcurrency += *a.CurrentConcurrency
		} else {
			result.ConcurrencyAvailable = false
		}
		if a.CurrentRPM != nil {
			rpm += *a.CurrentRPM
		} else {
			result.RPMAvailable = false
		}
		if a.QuotaDailyLimit != nil {
			result.DailyQuotaTotal += *a.QuotaDailyLimit
		}
		if a.QuotaWeeklyLimit != nil {
			result.WeeklyQuotaTotal += *a.QuotaWeeklyLimit
		}
	}
	result.SetSuccessRate()
	if result.RPMAvailable {
		result.CurrentRPM = &rpm
	}
	result.PlatformOptions = vendorPoolOptions(platforms)
	result.TypeOptions = vendorPoolOptions(types)
	result.StatusOptions = vendorPoolOptions(statuses)
	result.ProtocolOptions = vendorPoolOptions(protocols)
	today := timezone.StartOfDay(now)
	day, dayErr := h.vendorService.GetVendorUsage(ctx, v.ID, today, today.AddDate(0, 0, 1))
	week, weekErr := h.vendorService.GetVendorUsage(ctx, v.ID, now.Add(-7*24*time.Hour), now)
	if dayErr == nil && day != nil {
		result.TodayCostTotal = day.TotalCost
		result.TodayCostIncludingZeroOutputTotal = day.TotalCostIncludingZeroOutput
	}
	if weekErr == nil && week != nil {
		result.Last7dCostTotal = week.TotalCost
		result.Last7dCostIncludingZeroOutputTotal = week.TotalCostIncludingZeroOutput
	}
	result.UsageAvailable = dayErr == nil && weekErr == nil
	if result.UsageAvailable {
		result.UsageObservedAt = &now
	}
	response.Success(c, result)
}
