package handler

import (
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
	"strconv"
	"strings"
	"time"
)

type vendorRequestLogResponse struct {
	Kind                      service.OpsRequestKind   `json:"kind"`
	CreatedAt                 time.Time                `json:"created_at"`
	RequestID                 string                   `json:"request_id"`
	Platform                  string                   `json:"platform,omitempty"`
	Model                     string                   `json:"model,omitempty"`
	DurationMs                *int                     `json:"duration_ms,omitempty"`
	StatusCode                *int                     `json:"status_code,omitempty"`
	ErrorID                   *int64                   `json:"error_id,omitempty"`
	Phase                     string                   `json:"phase,omitempty"`
	Severity                  string                   `json:"severity,omitempty"`
	Message                   string                   `json:"message,omitempty"`
	AccountID                 *int64                   `json:"account_id,omitempty"`
	AccountName               string                   `json:"account_name,omitempty"`
	GroupID                   *int64                   `json:"group_id,omitempty"`
	Stream                    bool                     `json:"stream"`
	FirstTokenMs              *int                     `json:"first_token_ms,omitempty"`
	InboundEndpoint           string                   `json:"inbound_endpoint,omitempty"`
	UpstreamEndpoint          string                   `json:"upstream_endpoint,omitempty"`
	RequestedModel            string                   `json:"requested_model,omitempty"`
	UpstreamModel             string                   `json:"upstream_model,omitempty"`
	RequestType               string                   `json:"request_type,omitempty"`
	InputTokens               int                      `json:"input_tokens"`
	OutputTokens              int                      `json:"output_tokens"`
	CacheCreationTokens       int                      `json:"cache_creation_tokens"`
	CacheCreation5mTokens     int                      `json:"cache_creation_5m_tokens"`
	CacheCreation1hTokens     int                      `json:"cache_creation_1h_tokens"`
	CacheReadTokens           int                      `json:"cache_read_tokens"`
	TotalTokens               int                      `json:"total_tokens"`
	InputCost                 float64                  `json:"input_cost"`
	OutputCost                float64                  `json:"output_cost"`
	CacheCreationCost         float64                  `json:"cache_creation_cost"`
	CacheCreation5mCost       *float64                 `json:"cache_creation_5m_cost,omitempty"`
	CacheCreation1hCost       *float64                 `json:"cache_creation_1h_cost,omitempty"`
	CacheReadCost             float64                  `json:"cache_read_cost"`
	TotalCost                 float64                  `json:"total_cost"`
	ActualCost                float64                  `json:"actual_cost"`
	RateMultiplier            float64                  `json:"rate_multiplier"`
	ServiceTier               string                   `json:"service_tier,omitempty"`
	ReasoningEffort           string                   `json:"reasoning_effort,omitempty"`
	RequestedReasoningEffort  string                   `json:"requested_reasoning_effort,omitempty"`
	BillingMode               string                   `json:"billing_mode,omitempty"`
	BillingTier               string                   `json:"billing_tier,omitempty"`
	ModelMappingChain         string                   `json:"model_mapping_chain,omitempty"`
	CacheTTLOverridden        bool                     `json:"cache_ttl_overridden"`
	LongContextBillingApplied bool                     `json:"long_context_billing_applied"`
	PricingSnapshot           *service.PricingSnapshot `json:"pricing_snapshot,omitempty"`
}

func vendorRequestLogResponseFrom(row *service.OpsRequestDetail) *vendorRequestLogResponse {
	if row == nil {
		return nil
	}
	return &vendorRequestLogResponse{
		Kind:                      row.Kind,
		CreatedAt:                 row.CreatedAt,
		RequestID:                 row.RequestID,
		Platform:                  row.Platform,
		Model:                     row.Model,
		DurationMs:                row.DurationMs,
		StatusCode:                row.StatusCode,
		ErrorID:                   row.ErrorID,
		Phase:                     row.Phase,
		Severity:                  row.Severity,
		Message:                   vendorSafeLogText(row.Message, 512),
		AccountID:                 row.AccountID,
		AccountName:               row.AccountName,
		GroupID:                   row.GroupID,
		Stream:                    row.Stream,
		FirstTokenMs:              row.FirstTokenMs,
		InboundEndpoint:           vendorSafeLogText(row.InboundEndpoint, 256),
		UpstreamEndpoint:          vendorSafeLogText(row.UpstreamEndpoint, 256),
		RequestedModel:            row.RequestedModel,
		UpstreamModel:             row.UpstreamModel,
		RequestType:               row.RequestType,
		InputTokens:               row.InputTokens,
		OutputTokens:              row.OutputTokens,
		CacheCreationTokens:       row.CacheCreationTokens,
		CacheCreation5mTokens:     row.CacheCreation5mTokens,
		CacheCreation1hTokens:     row.CacheCreation1hTokens,
		CacheReadTokens:           row.CacheReadTokens,
		TotalTokens:               row.TotalTokens,
		InputCost:                 row.InputCost,
		OutputCost:                row.OutputCost,
		CacheCreationCost:         row.CacheCreationCost,
		CacheCreation5mCost:       row.CacheCreation5mCost,
		CacheCreation1hCost:       row.CacheCreation1hCost,
		CacheReadCost:             row.CacheReadCost,
		TotalCost:                 row.TotalCost,
		ActualCost:                row.ActualCost,
		RateMultiplier:            row.RateMultiplier,
		ServiceTier:               row.ServiceTier,
		ReasoningEffort:           row.ReasoningEffort,
		RequestedReasoningEffort:  row.RequestedReasoningEffort,
		BillingMode:               row.BillingMode,
		BillingTier:               row.BillingTier,
		ModelMappingChain:         row.ModelMappingChain,
		CacheTTLOverridden:        row.CacheTTLOverridden,
		LongContextBillingApplied: row.LongContextBillingApplied,
		PricingSnapshot:           row.PricingSnapshot,
	}
}

func (h *VendorPortalHandler) ListRequestLogs(c *gin.Context) {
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
	page, size := response.ParsePagination(c)
	size = min(size, 100)
	f := &service.OpsRequestDetailFilter{StartTime: &start, EndTime: &end, VendorID: &v.ID, Kind: strings.TrimSpace(c.Query("kind")), Platform: strings.TrimSpace(c.Query("platform")), Model: strings.TrimSpace(c.Query("model")), RequestID: strings.TrimSpace(c.Query("request_id")), Query: strings.TrimSpace(c.Query("q")), AccountQuery: strings.TrimSpace(c.Query("account")), Sort: strings.TrimSpace(c.Query("sort")), Page: page, PageSize: size}
	if f.AccountQuery == "" {
		f.AccountQuery = strings.TrimSpace(c.Query("account_query"))
	}
	if val := strings.TrimSpace(c.Query("group_id")); val != "" {
		id, err := strconv.ParseInt(val, 10, 64)
		if err != nil || id <= 0 {
			response.BadRequest(c, "Invalid group_id")
			return
		}
		f.GroupID = &id
	}
	logs, err := h.opsService.ListRequestDetails(c.Request.Context(), f)
	if err != nil {
		if strings.Contains(strings.ToLower(err.Error()), "invalid") {
			response.BadRequest(c, err.Error())
		} else {
			response.InternalError(c, "Failed to list request details")
		}
		return
	}
	items := make([]*vendorRequestLogResponse, 0, len(logs.Items))
	for _, row := range logs.Items {
		if item := vendorRequestLogResponseFrom(row); item != nil {
			items = append(items, item)
		}
	}
	response.Paginated(c, items, logs.Total, logs.Page, logs.PageSize)
}
