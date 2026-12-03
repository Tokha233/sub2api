package admin

import (
	"fmt"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/pkg/usagestats"
	"github.com/gin-gonic/gin"
	"net/url"
	"strconv"
	"strings"
)

func dashboardPositiveQuery(query url.Values, key string) (int64, error) {
	vals, ok := query[key]
	if !ok {
		return 0, nil
	}
	if len(vals) == 1 {
		if id, err := strconv.ParseInt(strings.TrimSpace(vals[0]), 10, 64); err == nil && id > 0 {
			return id, nil
		}
	}
	return 0, fmt.Errorf("invalid %s: provide one positive ID", key)
}

func parseDashboardConsumerID(c *gin.Context) (int64, error) {
	return dashboardPositiveQuery(c.Request.URL.Query(), "user_id")
}

func parseDashboardAccountScope(c *gin.Context) (usagestats.AccountScope, error) {
	var scope usagestats.AccountScope
	if _, err := parseDashboardConsumerID(c); err != nil {
		return scope, err
	}
	query := c.Request.URL.Query()
	if query.Has("proxy_id") {
		return scope, fmt.Errorf("proxy_id is not an account ownership filter; use vendor_id and account_id")
	}
	for key, target := range map[string]*int64{"admin_id": &scope.AdminID, "vendor_id": &scope.VendorID, "account_id": &scope.AccountID} {
		id, err := dashboardPositiveQuery(query, key)
		if err != nil {
			return scope, err
		}
		*target = id
	}
	return scope, nil
}

func (h *DashboardHandler) GetScopeOptions(c *gin.Context) {
	scope, err := parseDashboardAccountScope(c)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	opts, err := h.dashboardService.GetDashboardScopeOptions(c.Request.Context(), scope.VendorID)
	if err != nil {
		response.InternalError(c, "Failed to get dashboard scope options")
		return
	}
	response.Success(c, opts)
}

func parseDashboardUsageScope(c *gin.Context) (usagestats.UsageLogFilters, error) {
	scope, err := parseDashboardAccountScope(c)
	if err != nil {
		return usagestats.UsageLogFilters{}, err
	}
	userID, err := parseDashboardConsumerID(c)
	return usagestats.UsageLogFilters{UserID: userID, AccountScope: scope}, err
}
