// Reconstructed from the deployed linux/amd64 Go type descriptors.
package handler

import (
	"time"
)

type PaymentOrderResult struct {
	ID                  int64      "json:\"id\""
	UserID              int64      "json:\"user_id\""
	Amount              float64    "json:\"amount\""
	PayAmount           float64    "json:\"pay_amount\""
	FeeRate             float64    "json:\"fee_rate\""
	BonusAmount         float64    "json:\"bonus_amount\""
	Currency            string     "json:\"currency\""
	PaymentType         string     "json:\"payment_type\""
	OutTradeNo          string     "json:\"out_trade_no\""
	Status              string     "json:\"status\""
	OrderType           string     "json:\"order_type\""
	CreatedAt           time.Time  "json:\"created_at\""
	ExpiresAt           time.Time  "json:\"expires_at\""
	PaidAt              *time.Time "json:\"paid_at,omitempty\""
	CompletedAt         *time.Time "json:\"completed_at,omitempty\""
	RefundAmount        float64    "json:\"refund_amount\""
	RefundReason        *string    "json:\"refund_reason,omitempty\""
	RefundRequestedAt   *time.Time "json:\"refund_requested_at,omitempty\""
	RefundRequestedBy   *string    "json:\"refund_requested_by,omitempty\""
	RefundRequestReason *string    "json:\"refund_request_reason,omitempty\""
	PlanID              *int64     "json:\"plan_id,omitempty\""
	ProviderInstanceID  *string    "json:\"provider_instance_id,omitempty\""
}

type modelPlazaOfficialPricing struct {
	InputPrice         *float64                 "json:\"input_price\""
	OutputPrice        *float64                 "json:\"output_price\""
	CacheWritePrice    *float64                 "json:\"cache_write_price\""
	CacheWrite1hPrice  *float64                 "json:\"cache_write_1h_price,omitempty\""
	CacheWrite12hPrice *float64                 "json:\"cache_write_12h_price,omitempty\""
	CacheReadPrice     *float64                 "json:\"cache_read_price\""
	Intervals          []userPricingIntervalDTO "json:\"intervals,omitempty\""
}

type modelPlazaTimePricing struct {
	Timezone     string                        "json:\"timezone\""
	WeekdaysOnly bool                          "json:\"weekdays_only,omitempty\""
	Periods      []modelPlazaTimePricingPeriod "json:\"periods\""
}

type modelPlazaTimePricingPeriod struct {
	StartTime  string  "json:\"start_time\""
	EndTime    string  "json:\"end_time\""
	Multiplier float64 "json:\"multiplier\""
}

type userPricingIntervalDTO struct {
	MinTokens            int      "json:\"min_tokens\""
	MaxTokens            *int     "json:\"max_tokens\""
	TierLabel            string   "json:\"tier_label,omitempty\""
	InputPrice           *float64 "json:\"input_price\""
	OutputPrice          *float64 "json:\"output_price\""
	CacheWritePrice      *float64 "json:\"cache_write_price\""
	CacheWrite1hPrice    *float64 "json:\"cache_write_1h_price\""
	CacheWrite12hPrice   *float64 "json:\"cache_write_12h_price\""
	CacheReadPrice       *float64 "json:\"cache_read_price\""
	InputMultiplier      *float64 "json:\"input_multiplier\""
	OutputMultiplier     *float64 "json:\"output_multiplier\""
	CacheWriteMultiplier *float64 "json:\"cache_write_multiplier\""
	CacheReadMultiplier  *float64 "json:\"cache_read_multiplier\""
	PerRequestPrice      *float64 "json:\"per_request_price\""
}

type userSupportedModelPricing struct {
	BillingMode                string                   "json:\"billing_mode\""
	InputPrice                 *float64                 "json:\"input_price\""
	OutputPrice                *float64                 "json:\"output_price\""
	CacheWritePrice            *float64                 "json:\"cache_write_price\""
	CacheWrite1hPrice          *float64                 "json:\"cache_write_1h_price\""
	CacheWrite12hPrice         *float64                 "json:\"cache_write_12h_price\""
	CacheReadPrice             *float64                 "json:\"cache_read_price\""
	ReasoningEffortMultipliers map[string]float64       "json:\"reasoning_effort_multipliers,omitempty\""
	ImageInputPrice            *float64                 "json:\"image_input_price\""
	ImageOutputPrice           *float64                 "json:\"image_output_price\""
	PerRequestPrice            *float64                 "json:\"per_request_price\""
	Intervals                  []userPricingIntervalDTO "json:\"intervals\""
}

type vendorAlertLogResponse struct {
	ID          int64      "json:\"id\""
	CreatedAt   time.Time  "json:\"created_at\""
	RequestID   string     "json:\"request_id,omitempty\""
	Phase       string     "json:\"phase,omitempty\""
	Type        string     "json:\"type,omitempty\""
	ErrorOwner  string     "json:\"error_owner,omitempty\""
	ErrorSource string     "json:\"error_source,omitempty\""
	Severity    string     "json:\"severity,omitempty\""
	StatusCode  int        "json:\"status_code\""
	Platform    string     "json:\"platform,omitempty\""
	Model       string     "json:\"model,omitempty\""
	Message     string     "json:\"message,omitempty\""
	Resolved    bool       "json:\"resolved\""
	ResolvedAt  *time.Time "json:\"resolved_at,omitempty\""
}

type vendorChannelResponse struct {
	ID                 int64   "json:\"id\""
	Name               string  "json:\"name\""
	Description        string  "json:\"description\""
	Status             string  "json:\"status\""
	BillingModelSource string  "json:\"billing_model_source\""
	RestrictModels     bool    "json:\"restrict_models\""
	GroupIDs           []int64 "json:\"group_ids\""
	PricingCount       int     "json:\"pricing_count\""
	ModelCount         int     "json:\"model_count\""
	MappingCount       int     "json:\"mapping_count\""
	CreatedAt          string  "json:\"created_at\""
	UpdatedAt          string  "json:\"updated_at\""
}

type vendorMixedChannelCheckRequest struct {
	Platform  string  "json:\"platform\" binding:\"required\""
	GroupIDs  []int64 "json:\"group_ids\""
	AccountID *int64  "json:\"account_id\""
}

type vendorUsageResponse struct {
	Period                       string  "json:\"period\""
	TotalCost                    float64 "json:\"total_cost\""
	TotalCostIncludingZeroOutput float64 "json:\"total_cost_including_zero_output\""
	AccountCount                 int64   "json:\"account_count\""
}
