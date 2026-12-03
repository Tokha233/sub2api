package handler

import (
	"errors"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/pkg/timezone"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/Wei-Shaw/sub2api/internal/util/logredact"
	"github.com/gin-gonic/gin"
)

func (h *VendorPortalHandler) ListAudit(c *gin.Context) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	limit, err := strconv.Atoi(strings.TrimSpace(c.Query("limit")))
	if err != nil || limit < 1 {
		limit = 100
	}
	rows, err := h.vendorService.ListVendorAudit(c.Request.Context(), v.ID, min(limit, 500))
	if err != nil {
		if errors.Is(err, service.ErrServiceUnavailableVendorAudit) {
			response.Error(c, 503, "Vendor self-service is unavailable")
		} else {
			response.ErrorFrom(c, err)
		}
		return
	}
	response.Success(c, rows)
}

func vendorRequestLogTimeRange(c *gin.Context) (time.Time, time.Time, error) {
	now := timezone.Now()
	startText, endText := strings.TrimSpace(c.Query("start_time")), strings.TrimSpace(c.Query("end_time"))
	if startText != "" || endText != "" {
		start, end := now.Add(-24*time.Hour), now
		var err error
		if startText != "" {
			start, err = time.Parse(time.RFC3339Nano, startText)
			if err != nil {
				return time.Time{}, time.Time{}, errors.New("invalid start_time")
			}
		}
		if endText != "" {
			end, err = time.Parse(time.RFC3339Nano, endText)
			if err != nil {
				return time.Time{}, time.Time{}, errors.New("invalid end_time")
			}
		}
		if start.After(end) {
			start, end = end, start
		}
		return start, end, nil
	}
	var window time.Duration
	switch strings.TrimSpace(strings.ToLower(c.Query("time_range"))) {
	case "", "1h":
		window = time.Hour
	case "5m":
		window = 5 * time.Minute
	case "30m":
		window = 30 * time.Minute
	case "6h":
		window = 6 * time.Hour
	case "1d", "24h":
		window = 24 * time.Hour
	default:
		return time.Time{}, time.Time{}, errors.New("invalid time_range")
	}
	return now.Add(-window), now, nil
}

var vendorLogAuthorizationPattern = regexp.MustCompile(`(?i)\b(Bearer|Basic|Token)\s+[^\s,;]+`)

func vendorSafeLogText(input string, limit int) string {
	input = vendorLogAuthorizationPattern.ReplaceAllString(input, "$1 ***")
	text := logredact.RedactText(input, "authorization", "api_key", "x_api_key", "cookie", "set_cookie", "proxy_password", "secret", "token", "session", "session_id", "upstream_request_id", "client_ip", "user_agent", "email", "user_email", "headers", "body", "prompt", "input", "output", "response")
	text = vendorLogAuthorizationPattern.ReplaceAllString(strings.TrimSpace(text), "$1 ***")
	if text != "" && limit > 0 {
		runes := []rune(text)
		if len(runes) > limit {
			return string(runes[:limit]) + "…"
		}
	}
	return text
}

func vendorAlertLogResponseFrom(log *service.OpsErrorLog) *vendorAlertLogResponse {
	if log == nil {
		return nil
	}
	return &vendorAlertLogResponse{ID: log.ID, CreatedAt: log.CreatedAt, RequestID: log.RequestID, Phase: log.Phase, Type: log.Type, ErrorOwner: log.Owner, ErrorSource: log.Source, Severity: log.Severity, StatusCode: log.StatusCode, Platform: log.Platform, Model: log.Model, Message: vendorSafeLogText(log.Message, 512), Resolved: log.Resolved, ResolvedAt: log.ResolvedAt}
}

func (h *VendorPortalHandler) GetAlertLogs(c *gin.Context) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	if h.opsService == nil {
		response.Error(c, 503, "Ops service not available")
		return
	}
	start, end, err := vendorRequestLogTimeRange(c)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	page, pageSize := response.ParsePagination(c)
	pageSize = min(pageSize, 100)
	filter := &service.OpsErrorLogFilter{StartTime: &start, EndTime: &end, VendorID: &v.ID, View: "all", Page: page, PageSize: pageSize, Platform: strings.TrimSpace(c.Query("platform")), Model: strings.TrimSpace(c.Query("model")), Phase: strings.TrimSpace(c.Query("phase")), Owner: strings.TrimSpace(c.Query("error_owner")), Source: strings.TrimSpace(c.Query("error_source")), Query: strings.TrimSpace(c.Query("q"))}
	if text := strings.TrimSpace(c.Query("resolved")); text != "" {
		flag, err := strconv.ParseBool(text)
		if err != nil {
			response.BadRequest(c, "Invalid resolved")
			return
		}
		filter.Resolved = &flag
	}
	filter.SetSort(c.Query("sort_by"), c.Query("sort_order"))
	logs, err := h.opsService.GetErrorLogs(c.Request.Context(), filter)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	results := make([]*vendorAlertLogResponse, 0)
	total := 0
	if logs != nil {
		total = logs.Total
		for _, log := range logs.Errors {
			if item := vendorAlertLogResponseFrom(log); item != nil {
				results = append(results, item)
			}
		}
	}
	response.Paginated(c, results, int64(total), page, pageSize)
}
