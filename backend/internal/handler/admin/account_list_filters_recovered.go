package admin

import (
	"context"
	"strconv"
	"strings"
	"time"

	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func normalizeAccountListProtocol(value string) (string, error) {
	value = strings.ToLower(strings.TrimSpace(value))
	switch value {
	case "", "all":
		return "", nil
	case "adaptive", "anthropic", "responses", "chat_completions":
		return value, nil
	default:
		return "", infraerrors.BadRequest("INVALID_ACCOUNT_PROTOCOL", "invalid account protocol")
	}
}

func normalizeAccountListStatus(value string) (string, error) {
	value = strings.ToLower(strings.TrimSpace(value))
	switch value {
	case "", "all":
		return "", nil
	case "inactive":
		return "disabled", nil
	case "error", "active", "revoked", "cooldown", "disabled", "available", "rate_limited", "unschedulable", "fable_available", "temp_unschedulable", "identity_verification_required":
		return value, nil
	default:
		return "", infraerrors.BadRequest("INVALID_ACCOUNT_STATUS", "invalid account status")
	}
}

func normalizeAccountListSort(value string) string {
	switch strings.ToLower(strings.TrimSpace(value)) {
	case "last_used":
		return "last_used_at"
	case "five_hour_reset":
		return "recovery_5h"
	case "seven_day_reset":
		return "recovery_7d"
	case "fable5_reset":
		return "recovery_fable5"
	}
	return strings.ToLower(strings.TrimSpace(value))
}

func parseAccountListGroup(value string) (int64, error) {
	value = strings.TrimSpace(value)
	switch value {
	case "":
		return 0, nil
	case "__none__", "ungrouped":
		return service.AccountListGroupUngrouped, nil
	}
	id, err := strconv.ParseInt(value, 10, 64)
	if err != nil || id < 0 {
		return 0, infraerrors.BadRequest("INVALID_GROUP_FILTER", "invalid group filter")
	}
	return id, nil
}

func parseAccountListOwner(value string) (vendorID, adminID *int64, err error) {
	value = strings.TrimSpace(value)
	if value == "" {
		return nil, nil, nil
	}
	if value == "__platform__" {
		var id int64
		return &id, nil, nil
	}
	if strings.HasPrefix(strings.ToLower(value), "admin:") {
		id, err := strconv.ParseInt(strings.TrimSpace(value[len("admin:"):]), 10, 64)
		if err != nil || id <= 0 {
			return nil, nil, infraerrors.BadRequest("INVALID_OWNER_FILTER", "invalid owner filter")
		}
		return nil, &id, nil
	}
	if strings.HasPrefix(strings.ToLower(value), "vendor:") {
		value = strings.TrimSpace(value[len("vendor:"):])
	}
	id, err := strconv.ParseInt(value, 10, 64)
	if err != nil || id <= 0 {
		return nil, nil, infraerrors.BadRequest("INVALID_OWNER_FILTER", "invalid owner filter")
	}
	return &id, nil, nil
}

var accountRecoveryWindows = map[string]int{"all": 0, "15m": 15, "1h": 60, "2h": 120, "3h": 180, "4h": 240, "5h": 300}

func parseAccountRecoveryWindow(value, reason string) (int, error) {
	minutes, ok := accountRecoveryWindows[strings.ToLower(strings.TrimSpace(value))]
	if !ok {
		return 0, infraerrors.BadRequest(reason, "invalid recovery window")
	}
	return minutes, nil
}

func parseRecoveryWithinMinutes(value string) int {
	n, err := strconv.Atoi(strings.TrimSpace(value))
	if err != nil || n <= 0 {
		return 0
	}
	return n
}

func parseAccountListFilters(c *gin.Context) (service.AccountListFilters, error) {
	f := service.AccountListFilters{
		Platform: strings.TrimSpace(c.Query("platform")), Protocol: strings.TrimSpace(c.Query("protocol")),
		Type: strings.TrimSpace(c.Query("type")), PrivacyMode: strings.TrimSpace(c.Query("privacy_mode")),
		SortBy: strings.TrimSpace(c.Query("sort")), SortOrder: strings.ToLower(strings.TrimSpace(c.Query("direction"))),
	}
	var err error
	if f.Protocol, err = normalizeAccountListProtocol(f.Protocol); err != nil {
		return service.AccountListFilters{}, err
	}
	if f.SortBy == "" {
		f.SortBy = strings.TrimSpace(c.DefaultQuery("sort_by", "created_at"))
	}
	if f.SortOrder == "" {
		f.SortOrder = strings.ToLower(strings.TrimSpace(c.DefaultQuery("sort_order", "desc")))
	}
	if f.SortOrder != "asc" && f.SortOrder != "desc" {
		return service.AccountListFilters{}, infraerrors.BadRequest("INVALID_SORT_DIRECTION", "invalid sort direction")
	}
	f.SortBy = normalizeAccountListSort(f.SortBy)
	if values := c.Request.URL.Query(); values.Has("query") {
		f.Query = strings.TrimSpace(values.Get("query"))
	} else {
		f.Query = strings.TrimSpace(c.Query("search"))
	}
	if len(f.Query) > 100 {
		f.Query = f.Query[:100]
	}
	if f.Status, err = normalizeAccountListStatus(c.Query("status")); err != nil {
		return service.AccountListFilters{}, err
	}
	if f.GroupID, err = parseAccountListGroup(c.Query("group")); err != nil {
		return service.AccountListFilters{}, err
	}
	if f.OwnerVendorID, f.OwnerAdminID, err = parseAccountListOwner(c.Query("owner")); err != nil {
		return service.AccountListFilters{}, err
	}
	if value, ok := c.GetQuery("recovery_window"); ok {
		if f.RecoveryWithinMinutes, err = parseAccountRecoveryWindow(value, "INVALID_RECOVERY_WINDOW"); err != nil {
			return service.AccountListFilters{}, err
		}
	} else {
		f.RecoveryWithinMinutes = parseRecoveryWithinMinutes(c.Query("recovery_within_minutes"))
	}
	if value, ok := c.GetQuery("fable_recovery_window"); ok {
		if f.FableRecoveryWithinMinutes, err = parseAccountRecoveryWindow(value, "INVALID_FABLE_RECOVERY_WINDOW"); err != nil {
			return service.AccountListFilters{}, err
		}
	}
	return f, nil
}

func (h *AccountHandler) listAllAccountsWithCanonicalFilters(ctx context.Context, f service.AccountListFilters) ([]service.Account, error) {
	if s, ok := h.adminService.(interface {
		ListAllAccountsWithFilters(context.Context, service.AccountListFilters) ([]service.Account, error)
	}); ok {
		return s.ListAllAccountsWithFilters(ctx, f)
	}
	return h.adminService.ListAccountsForSchedulerScoreFilter(ctx, f.Platform, f.Type, f.Status, f.Query, f.GroupID, f.PrivacyMode)
}

func (h *AccountHandler) LifecycleSummary(c *gin.Context) {
	f, err := parseAccountListFilters(c)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	accounts, err := h.listAllAccountsWithCanonicalFilters(c.Request.Context(), f)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, service.BuildAccountLifecycleSummary(accounts, time.Now()))
}
