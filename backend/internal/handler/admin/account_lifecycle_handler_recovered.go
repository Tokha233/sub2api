package admin

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

type AccountLifecycleHandler struct {
	lifecycleService *service.AccountLifecycleService
}

func NewAccountLifecycleHandler(s *service.AccountLifecycleService) *AccountLifecycleHandler {
	return &AccountLifecycleHandler{lifecycleService: s}
}

func (h *AccountLifecycleHandler) GetStats(c *gin.Context) {
	period := strings.TrimSpace(c.DefaultQuery("range", "30d"))
	var start, end *time.Time
	if period == "custom" {
		from, to := strings.TrimSpace(c.Query("start")), strings.TrimSpace(c.Query("end"))
		if from == "" || to == "" {
			response.BadRequest(c, "start and end are required when range=custom")
			return
		}
		a, err := time.Parse(time.RFC3339, from)
		if err != nil {
			response.BadRequest(c, "invalid start: expected RFC3339 format")
			return
		}
		b, err := time.Parse(time.RFC3339, to)
		if err != nil {
			response.BadRequest(c, "invalid end: expected RFC3339 format")
			return
		}
		start, end = &a, &b
	}
	filters, err := parseAccountLifecycleFilters(c)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	stats, err := h.lifecycleService.GetLifecycleStatsWithFilters(c.Request.Context(), period, start, end, filters)
	if err != nil {
		msg := err.Error()
		for _, prefix := range []string{"unsupported time range", "start and end", "end must be after"} {
			if strings.HasPrefix(msg, prefix) {
				response.BadRequest(c, msg)
				return
			}
		}
		response.Error(c, http.StatusInternalServerError, "failed to query lifecycle stats")
		return
	}
	response.Success(c, stats)
}

func parseAccountLifecycleFilters(c *gin.Context) (service.AccountLifecycleFilters, error) {
	f := service.AccountLifecycleFilters{Platform: strings.TrimSpace(c.Query("platform")), Type: strings.TrimSpace(c.Query("type")), Status: strings.TrimSpace(c.Query("status")), Search: strings.TrimSpace(c.Query("search")), CostMode: service.AccountLifecycleCostMode(strings.TrimSpace(c.DefaultQuery("cost_mode", "billable")))}
	if f.CostMode != "billable" && f.CostMode != "inclusive" {
		return f, fmt.Errorf("cost_mode must be billable or inclusive")
	}
	readID := func(k string) (int64, error) {
		raw := strings.TrimSpace(c.Query(k))
		if raw == "" {
			return 0, nil
		}
		n, err := strconv.ParseInt(raw, 10, 64)
		if err != nil || n <= 0 {
			return 0, fmt.Errorf("%s must be a positive integer", k)
		}
		return n, nil
	}
	var err error
	if f.VendorID, err = readID("vendor_id"); err != nil {
		return f, err
	}
	if f.GroupID, err = readID("group_id"); err != nil {
		return f, err
	}
	readCost := func(k string) (*float64, error) {
		raw := strings.TrimSpace(c.Query(k))
		if raw == "" {
			return nil, nil
		}
		v, err := strconv.ParseFloat(raw, 64)
		if err != nil || v < 0 {
			return nil, fmt.Errorf("%s must be a non-negative number", k)
		}
		return &v, nil
	}
	if f.MinCost, err = readCost("min_cost"); err != nil {
		return f, err
	}
	if f.MaxCost, err = readCost("max_cost"); err != nil {
		return f, err
	}
	if f.MinCost != nil && f.MaxCost != nil && *f.MinCost > *f.MaxCost {
		return f, fmt.Errorf("min_cost must be less than or equal to max_cost")
	}
	return f, nil
}
