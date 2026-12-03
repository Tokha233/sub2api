package admin

import (
	"database/sql"
	"errors"
	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
	"strconv"
	"time"
)

type AlertWebhookHandler struct{ s *service.AlertWebhookService }

func NewAlertWebhookHandler(s *service.AlertWebhookService) *AlertWebhookHandler {
	return &AlertWebhookHandler{s: s}
}
func alertPathID(c *gin.Context, kind string) (int64, bool) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "invalid "+kind+" ID")
		return 0, false
	}
	return id, true
}
func (h *AlertWebhookHandler) ListDeliveryLogs(c *gin.Context) {
	var f model.AlertDeliveryLogFilter
	for _, p := range []struct {
		key  string
		dest **int64
	}{{"channel_id", &f.ChannelID}, {"rule_id", &f.RuleID}} {
		if s := c.Query(p.key); s != "" {
			id, err := strconv.ParseInt(s, 10, 64)
			if err != nil {
				response.BadRequest(c, "invalid "+p.key)
				return
			}
			*p.dest = &id
		}
	}
	if s := c.Query("limit"); s != "" {
		n, err := strconv.Atoi(s)
		if err != nil || n <= 0 {
			response.BadRequest(c, "invalid limit")
			return
		}
		f.Limit = n
	}
	if s := c.Query("offset"); s != "" {
		n, err := strconv.Atoi(s)
		if err != nil || n < 0 {
			response.BadRequest(c, "invalid offset")
			return
		}
		f.Offset = n
	}
	items, total, err := h.s.ListDeliveryLogs(c.Request.Context(), f)
	if err != nil {
		response.InternalError(c, "failed to list delivery logs")
		return
	}
	response.Success(c, gin.H{"items": items, "total": total})
}
func (h *AlertWebhookHandler) ListChannels(c *gin.Context) {
	items, err := h.s.ListChannels(c.Request.Context())
	if err != nil {
		response.InternalError(c, "failed to list channels")
		return
	}
	response.Success(c, items)
}

func (h *AlertWebhookHandler) CreateChannel(c *gin.Context) {
	v := &model.AlertWebhookChannel{Enabled: true}
	var req createAlertChannelRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	v.Name = req.Name
	v.Type = req.Type
	v.URL = req.URL
	v.HeadersJSON = req.Headers
	if req.Enabled != nil {
		v.Enabled = *req.Enabled
	}
	if err := h.s.CreateChannel(c.Request.Context(), v); err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	response.Success(c, v)
}

func (h *AlertWebhookHandler) UpdateChannel(c *gin.Context) {
	id, ok := alertPathID(c, "channel")
	if !ok {
		return
	}
	v, err := h.s.GetChannelByID(c.Request.Context(), id)
	if errors.Is(err, sql.ErrNoRows) || err == nil && v == nil {
		response.NotFound(c, "channel not found")
		return
	}
	if err != nil {
		response.InternalError(c, "failed to fetch channel")
		return
	}
	var req updateAlertChannelRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	if req.Name != nil {
		v.Name = *req.Name
	}
	if req.Type != nil {
		v.Type = *req.Type
	}
	if req.URL != nil {
		v.URL = *req.URL
	}
	if req.Headers != nil {
		v.HeadersJSON = req.Headers
	}
	if req.Enabled != nil {
		v.Enabled = *req.Enabled
	}
	v.CreatedAt = time.Time{}
	if err := h.s.UpdateChannel(c.Request.Context(), v); err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	response.Success(c, v)
}
func (h *AlertWebhookHandler) DeleteChannel(c *gin.Context) {
	id, ok := alertPathID(c, "channel")
	if !ok {
		return
	}
	if err := h.s.DeleteChannel(c.Request.Context(), id); err != nil {
		response.InternalError(c, "failed to delete channel")
		return
	}
	response.Success(c, gin.H{"message": "channel deleted"})
}
func (h *AlertWebhookHandler) ListRules(c *gin.Context) {
	items, err := h.s.ListRules(c.Request.Context())
	if err != nil {
		response.InternalError(c, "failed to list rules")
		return
	}
	response.Success(c, items)
}

type createRuleRequest struct {
	Name         string  `json:"name"          binding:"required"`
	Type         string  `json:"type"          binding:"required"`
	Threshold    float64 `json:"threshold"`
	WindowSecs   int     `json:"window_secs"`
	CooldownSecs int     `json:"cooldown_secs"`
	ChannelIDs   []int64 `json:"channel_ids"`
	Enabled      *bool   `json:"enabled"`
}

func (h *AlertWebhookHandler) CreateRule(c *gin.Context) {
	v := &model.AlertRule{Enabled: true}
	var req createRuleRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	v.Name = req.Name
	v.Type = req.Type
	v.Threshold = req.Threshold
	v.WindowSecs = req.WindowSecs
	v.CooldownSecs = req.CooldownSecs
	v.ChannelIDs = req.ChannelIDs
	if req.Enabled != nil {
		v.Enabled = *req.Enabled
	}
	if err := h.s.CreateRule(c.Request.Context(), v); err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	response.Success(c, v)
}

type updateRuleRequest struct {
	Name         *string  `json:"name"`
	Type         *string  `json:"type"`
	Threshold    *float64 `json:"threshold"`
	WindowSecs   *int     `json:"window_secs"`
	CooldownSecs *int     `json:"cooldown_secs"`
	ChannelIDs   []int64  `json:"channel_ids"`
	Enabled      *bool    `json:"enabled"`
}

func (h *AlertWebhookHandler) UpdateRule(c *gin.Context) {
	id, ok := alertPathID(c, "rule")
	if !ok {
		return
	}
	v, err := h.s.GetRuleByID(c.Request.Context(), id)
	if errors.Is(err, sql.ErrNoRows) || err == nil && v == nil {
		response.NotFound(c, "rule not found")
		return
	}
	if err != nil {
		response.InternalError(c, "failed to fetch rule")
		return
	}
	var req updateRuleRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	if req.Name != nil {
		v.Name = *req.Name
	}
	if req.Type != nil {
		v.Type = *req.Type
	}
	if req.Threshold != nil {
		v.Threshold = *req.Threshold
	}
	if req.WindowSecs != nil {
		v.WindowSecs = *req.WindowSecs
	}
	if req.CooldownSecs != nil {
		v.CooldownSecs = *req.CooldownSecs
	}
	if req.ChannelIDs != nil {
		v.ChannelIDs = req.ChannelIDs
	}
	if req.Enabled != nil {
		v.Enabled = *req.Enabled
	}
	v.CreatedAt = time.Time{}
	if err := h.s.UpdateRule(c.Request.Context(), v); err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	response.Success(c, v)
}
func (h *AlertWebhookHandler) DeleteRule(c *gin.Context) {
	id, ok := alertPathID(c, "rule")
	if !ok {
		return
	}
	if err := h.s.DeleteRule(c.Request.Context(), id); err != nil {
		response.InternalError(c, "failed to delete rule")
		return
	}
	response.Success(c, gin.H{"message": "rule deleted"})
}

func (h *AlertWebhookHandler) TestChannel(c *gin.Context) {
	id, ok := alertPathID(c, "channel")
	if !ok {
		return
	}
	if err := h.s.TestChannel(c.Request.Context(), id); err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"message": "test message sent"})
}
