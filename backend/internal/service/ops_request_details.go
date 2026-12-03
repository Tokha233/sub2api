package service

import (
	"context"
	"time"
)

type OpsRequestKind string

const (
	OpsRequestKindSuccess OpsRequestKind = "success"
	OpsRequestKindError   OpsRequestKind = "error"
)

// OpsRequestDetail is a request-level view across success (usage_logs) and error (ops_error_logs).
// It powers "request drilldown" UIs without exposing full request bodies for successful requests.
type OpsRequestDetail struct {
	Kind                      OpsRequestKind   `json:"kind"`
	CreatedAt                 time.Time        `json:"created_at"`
	RequestID                 string           `json:"request_id"`
	TraceID                   string           `json:"trace_id,omitempty"`
	MRTraceID                 string           `json:"mr_trace_id,omitempty"`
	MRRequestID               string           `json:"mr_request_id,omitempty"`
	Platform                  string           `json:"platform,omitempty"`
	Model                     string           `json:"model,omitempty"`
	DurationMs                *int             `json:"duration_ms,omitempty"`
	FirstTokenMs              *int             `json:"first_token_ms,omitempty"`
	StatusCode                *int             `json:"status_code,omitempty"`
	ErrorID                   *int64           `json:"error_id,omitempty"`
	Phase                     string           `json:"phase,omitempty"`
	Severity                  string           `json:"severity,omitempty"`
	Message                   string           `json:"message,omitempty"`
	UserID                    *int64           `json:"user_id,omitempty"`
	APIKeyID                  *int64           `json:"api_key_id,omitempty"`
	UserEmail                 string           `json:"user_email,omitempty"`
	UserName                  string           `json:"user_name,omitempty"`
	APIKeyName                string           `json:"api_key_name,omitempty"`
	APIKeyMasked              string           `json:"api_key_masked,omitempty"`
	AccountID                 *int64           `json:"account_id,omitempty"`
	AccountName               string           `json:"account_name,omitempty"`
	GroupID                   *int64           `json:"group_id,omitempty"`
	GroupName                 string           `json:"group_name,omitempty"`
	Stream                    bool             `json:"stream"`
	InboundEndpoint           string           `json:"inbound_endpoint,omitempty"`
	UpstreamEndpoint          string           `json:"upstream_endpoint,omitempty"`
	RequestedModel            string           `json:"requested_model,omitempty"`
	UpstreamModel             string           `json:"upstream_model,omitempty"`
	RequestType               string           `json:"request_type,omitempty"`
	UserAgent                 string           `json:"user_agent,omitempty"`
	ClientIP                  string           `json:"client_ip,omitempty"`
	SessionID                 string           `json:"session_id,omitempty"`
	UpstreamRequestID         string           `json:"upstream_request_id,omitempty"`
	InputTokens               int              `json:"input_tokens"`
	OutputTokens              int              `json:"output_tokens"`
	CacheCreationTokens       int              `json:"cache_creation_tokens"`
	CacheReadTokens           int              `json:"cache_read_tokens"`
	TotalTokens               int              `json:"total_tokens"`
	TotalCost                 float64          `json:"total_cost"`
	ActualCost                float64          `json:"actual_cost"`
	ServiceTier               string           `json:"service_tier,omitempty"`
	ReasoningEffort           string           `json:"reasoning_effort,omitempty"`
	RequestedReasoningEffort  string           `json:"requested_reasoning_effort,omitempty"`
	BillingMode               string           `json:"billing_mode,omitempty"`
	BillingTier               string           `json:"billing_tier,omitempty"`
	ModelMappingChain         string           `json:"model_mapping_chain,omitempty"`
	CacheCreation5mTokens     int              `json:"cache_creation_5m_tokens"`
	CacheCreation1hTokens     int              `json:"cache_creation_1h_tokens"`
	InputCost                 float64          `json:"input_cost"`
	OutputCost                float64          `json:"output_cost"`
	CacheCreationCost         float64          `json:"cache_creation_cost"`
	CacheCreation5mCost       *float64         `json:"cache_creation_5m_cost,omitempty"`
	CacheCreation1hCost       *float64         `json:"cache_creation_1h_cost,omitempty"`
	CacheReadCost             float64          `json:"cache_read_cost"`
	RateMultiplier            float64          `json:"rate_multiplier"`
	AccountRateMultiplier     *float64         `json:"account_rate_multiplier,omitempty"`
	AccountStatsCost          *float64         `json:"account_stats_cost,omitempty"`
	CacheTTLOverridden        bool             `json:"cache_ttl_overridden"`
	LongContextBillingApplied bool             `json:"long_context_billing_applied"`
	PricingSnapshot           *PricingSnapshot `json:"pricing_snapshot,omitempty"`
	InboundRequest            *OpsHTTPPayload  `json:"inbound_request,omitempty"`
	UpstreamRequest           *OpsHTTPPayload  `json:"upstream_request,omitempty"`
	UpstreamResponse          *OpsHTTPPayload  `json:"upstream_response,omitempty"`
	ClientResponse            *OpsHTTPPayload  `json:"client_response,omitempty"`
}

type OpsRequestDetailFilter struct {
	StartTime      *time.Time
	EndTime        *time.Time
	Kind           string
	Platform       string
	GroupID        *int64
	VendorID       *int64
	UserID         *int64
	APIKeyID       *int64
	AccountID      *int64
	Model          string
	RequestID      string
	TraceID        string
	Query          string
	RequesterQuery string
	AccountQuery   string
	MinDurationMs  *int
	MaxDurationMs  *int
	Sort           string
	Page           int
	PageSize       int
}

func (f *OpsRequestDetailFilter) Normalize() (page, pageSize int, startTime, endTime time.Time) {
	page = 1
	pageSize = 50
	endTime = time.Now()
	startTime = endTime.Add(-1 * time.Hour)

	if f == nil {
		return page, pageSize, startTime, endTime
	}

	if f.Page > 0 {
		page = f.Page
	}
	if f.PageSize > 0 {
		pageSize = f.PageSize
	}
	if pageSize > 100 {
		pageSize = 100
	}

	if f.EndTime != nil {
		endTime = *f.EndTime
	}
	if f.StartTime != nil {
		startTime = *f.StartTime
	} else if f.EndTime != nil {
		startTime = endTime.Add(-1 * time.Hour)
	}

	if startTime.After(endTime) {
		startTime, endTime = endTime, startTime
	}

	return page, pageSize, startTime, endTime
}

type OpsRequestDetailList struct {
	Items    []*OpsRequestDetail `json:"items"`
	Total    int64               `json:"total"`
	Page     int                 `json:"page"`
	PageSize int                 `json:"page_size"`
}

func (s *OpsService) ListRequestDetails(ctx context.Context, filter *OpsRequestDetailFilter) (*OpsRequestDetailList, error) {
	if err := s.RequireMonitoringEnabled(ctx); err != nil {
		return nil, err
	}
	if s.opsRepo == nil {
		return &OpsRequestDetailList{
			Items:    []*OpsRequestDetail{},
			Total:    0,
			Page:     1,
			PageSize: 50,
		}, nil
	}

	page, pageSize, startTime, endTime := filter.Normalize()
	filterCopy := &OpsRequestDetailFilter{}
	if filter != nil {
		*filterCopy = *filter
	}
	filterCopy.Page = page
	filterCopy.PageSize = pageSize
	filterCopy.StartTime = &startTime
	filterCopy.EndTime = &endTime

	items, total, err := s.opsRepo.ListRequestDetails(ctx, filterCopy)
	if err != nil {
		return nil, err
	}
	if items == nil {
		items = []*OpsRequestDetail{}
	}

	return &OpsRequestDetailList{
		Items:    items,
		Total:    total,
		Page:     page,
		PageSize: pageSize,
	}, nil
}
