package handler

import (
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
	"strconv"
	"strings"
	"time"
)

type vendorRequestLogErrorResponse struct {
	ID                 int64      `json:"id"`
	CreatedAt          time.Time  `json:"created_at"`
	Phase              string     `json:"phase,omitempty"`
	Type               string     `json:"type,omitempty"`
	ErrorOwner         string     `json:"error_owner,omitempty"`
	ErrorSource        string     `json:"error_source,omitempty"`
	Severity           string     `json:"severity,omitempty"`
	StatusCode         int        `json:"status_code"`
	Platform           string     `json:"platform,omitempty"`
	Model              string     `json:"model,omitempty"`
	Resolved           bool       `json:"resolved"`
	ResolvedAt         *time.Time `json:"resolved_at,omitempty"`
	RequestID          string     `json:"request_id,omitempty"`
	Message            string     `json:"message,omitempty"`
	AccountID          *int64     `json:"account_id,omitempty"`
	GroupID            *int64     `json:"group_id,omitempty"`
	Stream             bool       `json:"stream"`
	InboundEndpoint    string     `json:"inbound_endpoint,omitempty"`
	UpstreamEndpoint   string     `json:"upstream_endpoint,omitempty"`
	RequestedModel     string     `json:"requested_model,omitempty"`
	UpstreamModel      string     `json:"upstream_model,omitempty"`
	RequestType        *int16     `json:"request_type,omitempty"`
	UpstreamStatusCode *int       `json:"upstream_status_code,omitempty"`
	IsBusinessLimited  bool       `json:"is_business_limited"`
}

func vendorRequestLogErrorResponseFrom(d *service.OpsErrorLogDetail) *vendorRequestLogErrorResponse {
	if d == nil {
		return nil
	}
	return &vendorRequestLogErrorResponse{ID: d.ID, CreatedAt: d.CreatedAt, Phase: d.Phase, Type: d.Type, ErrorOwner: d.Owner, ErrorSource: d.Source, Severity: d.Severity,
		StatusCode: d.StatusCode, Platform: d.Platform, Model: d.Model, Resolved: d.Resolved, ResolvedAt: d.ResolvedAt,
		RequestID: d.RequestID, Message: vendorSafeLogText(d.Message, 512), AccountID: d.AccountID, GroupID: d.GroupID, Stream: d.Stream,
		InboundEndpoint: vendorSafeLogText(d.InboundEndpoint, 256), UpstreamEndpoint: vendorSafeLogText(d.UpstreamEndpoint, 256),
		RequestedModel: d.RequestedModel, UpstreamModel: d.UpstreamModel, RequestType: d.RequestType, UpstreamStatusCode: d.UpstreamStatusCode, IsBusinessLimited: d.IsBusinessLimited}
}

func (h *VendorPortalHandler) GetRequestLogError(c *gin.Context) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	if h.opsService == nil {
		response.Error(c, 503, "Ops service not available")
		return
	}
	id, err := strconv.ParseInt(strings.TrimSpace(c.Param("id")), 10, 64)
	if err != nil || id <= 0 {
		response.BadRequest(c, "Invalid error id")
		return
	}
	detail, err := h.opsService.GetVendorErrorLogByID(c.Request.Context(), v.ID, id)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, vendorRequestLogErrorResponseFrom(detail))
}
