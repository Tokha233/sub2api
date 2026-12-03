// Reconstructed from the deployed linux/amd64 Go type descriptors.
package admin

import (
	"time"
)

type AdminPaymentOrderResult struct {
	ID                  int64      "json:\"id\""
	UserID              int64      "json:\"user_id\""
	UserEmail           string     "json:\"user_email,omitempty\""
	UserName            string     "json:\"user_name,omitempty\""
	UserNotes           *string    "json:\"user_notes,omitempty\""
	Amount              float64    "json:\"amount\""
	PayAmount           float64    "json:\"pay_amount\""
	FeeRate             float64    "json:\"fee_rate\""
	BonusAmount         float64    "json:\"bonus_amount\""
	Currency            string     "json:\"currency\""
	RechargeCode        string     "json:\"recharge_code,omitempty\""
	OutTradeNo          string     "json:\"out_trade_no\""
	PaymentType         string     "json:\"payment_type\""
	PaymentTradeNo      string     "json:\"payment_trade_no,omitempty\""
	PayURL              *string    "json:\"pay_url,omitempty\""
	QRCode              *string    "json:\"qr_code,omitempty\""
	QRCodeImg           *string    "json:\"qr_code_img,omitempty\""
	OrderType           string     "json:\"order_type\""
	PlanID              *int64     "json:\"plan_id,omitempty\""
	SubscriptionGroupID *int64     "json:\"subscription_group_id,omitempty\""
	SubscriptionDays    *int       "json:\"subscription_days,omitempty\""
	ProviderInstanceID  *string    "json:\"provider_instance_id,omitempty\""
	ProviderKey         *string    "json:\"provider_key,omitempty\""
	Status              string     "json:\"status\""
	RefundAmount        float64    "json:\"refund_amount\""
	RefundReason        *string    "json:\"refund_reason,omitempty\""
	RefundAt            *time.Time "json:\"refund_at,omitempty\""
	ForceRefund         bool       "json:\"force_refund,omitempty\""
	RefundRequestedAt   *time.Time "json:\"refund_requested_at,omitempty\""
	RefundRequestReason *string    "json:\"refund_request_reason,omitempty\""
	RefundRequestedBy   *string    "json:\"refund_requested_by,omitempty\""
	ExpiresAt           time.Time  "json:\"expires_at\""
	PaidAt              *time.Time "json:\"paid_at,omitempty\""
	CompletedAt         *time.Time "json:\"completed_at,omitempty\""
	FailedAt            *time.Time "json:\"failed_at,omitempty\""
	FailedReason        *string    "json:\"failed_reason,omitempty\""
	ClientIP            string     "json:\"client_ip,omitempty\""
	SrcHost             string     "json:\"src_host,omitempty\""
	SrcURL              *string    "json:\"src_url,omitempty\""
	CreatedAt           time.Time  "json:\"created_at\""
	UpdatedAt           time.Time  "json:\"updated_at\""
}

type DashboardAggregationBackfillRequest struct {
	Start string "json:\"start\""
	End   string "json:\"end\""
}

type ResetSubscriptionQuotaRequest struct {
	Daily   bool "json:\"daily\""
	Weekly  bool "json:\"weekly\""
	Monthly bool "json:\"monthly\""
}

type UpdateBalanceRequest struct {
	Balance   float64 "json:\"balance\" binding:\"required,gt=0\""
	Operation string  "json:\"operation\" binding:\"required,oneof=set add subtract\""
	Notes     string  "json:\"notes\""
}

type accountStatsPricingRuleRequest struct {
	Name       string                       "json:\"name\""
	GroupIDs   []int64                      "json:\"group_ids\""
	AccountIDs []int64                      "json:\"account_ids\""
	Pricing    []channelModelPricingRequest "json:\"pricing\""
}

type accountStatsPricingRuleResponse struct {
	ID         int64                         "json:\"id\""
	Name       string                        "json:\"name\""
	GroupIDs   []int64                       "json:\"group_ids\""
	AccountIDs []int64                       "json:\"account_ids\""
	Pricing    []channelModelPricingResponse "json:\"pricing\""
}

type accountWindowCostSnapshot struct {
	standard            float64
	includingZeroOutput float64
}

type channelModelPricingRequest struct {
	Platform                   string                     "json:\"platform\" binding:\"omitempty,max=50\""
	Models                     []string                   "json:\"models\" binding:\"required,min=1,max=100\""
	BillingMode                string                     "json:\"billing_mode\" binding:\"omitempty,oneof=token per_request image\""
	InputPrice                 *float64                   "json:\"input_price\" binding:\"omitempty,min=0\""
	OutputPrice                *float64                   "json:\"output_price\" binding:\"omitempty,min=0\""
	CacheWritePrice            *float64                   "json:\"cache_write_price\" binding:\"omitempty,min=0\""
	CacheWrite1hPrice          *float64                   "json:\"cache_write_1h_price\" binding:\"omitempty,min=0\""
	CacheWrite12hPrice         *float64                   "json:\"cache_write_12h_price\" binding:\"omitempty,min=0\""
	CacheReadPrice             *float64                   "json:\"cache_read_price\" binding:\"omitempty,min=0\""
	FastMultiplier             *float64                   "json:\"fast_multiplier\" binding:\"omitempty,gt=0\""
	FlexMultiplier             *float64                   "json:\"flex_multiplier\" binding:\"omitempty,gt=0\""
	UltrafastMultiplier        *float64                   "json:\"ultrafast_multiplier\" binding:\"omitempty,gt=0\""
	ReasoningEffortMultipliers map[string]float64         "json:\"reasoning_effort_multipliers\""
	ImageInputPrice            *float64                   "json:\"image_input_price\" binding:\"omitempty,min=0\""
	ImageOutputPrice           *float64                   "json:\"image_output_price\" binding:\"omitempty,min=0\""
	PerRequestPrice            *float64                   "json:\"per_request_price\" binding:\"omitempty,min=0\""
	Intervals                  []pricingIntervalRequest   "json:\"intervals\""
	TimePricing                *channelTimePricingRequest "json:\"time_pricing\""
}

type channelModelPricingResponse struct {
	ID                         int64                       "json:\"id\""
	Platform                   string                      "json:\"platform\""
	Models                     []string                    "json:\"models\""
	BillingMode                string                      "json:\"billing_mode\""
	InputPrice                 *float64                    "json:\"input_price\""
	OutputPrice                *float64                    "json:\"output_price\""
	CacheWritePrice            *float64                    "json:\"cache_write_price\""
	CacheWrite1hPrice          *float64                    "json:\"cache_write_1h_price\""
	CacheWrite12hPrice         *float64                    "json:\"cache_write_12h_price\""
	CacheReadPrice             *float64                    "json:\"cache_read_price\""
	FastMultiplier             *float64                    "json:\"fast_multiplier\""
	FlexMultiplier             *float64                    "json:\"flex_multiplier\""
	UltrafastMultiplier        *float64                    "json:\"ultrafast_multiplier\""
	ReasoningEffortMultipliers map[string]float64          "json:\"reasoning_effort_multipliers\""
	ImageInputPrice            *float64                    "json:\"image_input_price\""
	ImageOutputPrice           *float64                    "json:\"image_output_price\""
	PerRequestPrice            *float64                    "json:\"per_request_price\""
	Intervals                  []pricingIntervalResponse   "json:\"intervals\""
	TimePricing                *channelTimePricingResponse "json:\"time_pricing\""
}

type channelTimePricingPeriodRequest struct {
	StartTime  string  "json:\"start_time\""
	EndTime    string  "json:\"end_time\""
	Multiplier float64 "json:\"multiplier\""
}

type channelTimePricingPeriodResponse struct {
	StartTime  string  "json:\"start_time\""
	EndTime    string  "json:\"end_time\""
	Multiplier float64 "json:\"multiplier\""
}

type channelTimePricingRequest struct {
	Timezone     string                            "json:\"timezone\""
	WeekdaysOnly bool                              "json:\"weekdays_only\""
	Periods      []channelTimePricingPeriodRequest "json:\"periods\""
}

type channelTimePricingResponse struct {
	Timezone     string                             "json:\"timezone\""
	WeekdaysOnly bool                               "json:\"weekdays_only\""
	Periods      []channelTimePricingPeriodResponse "json:\"periods\""
}

type opsAlertRuleValidatedInput struct {
	Name              string
	MetricType        string
	Operator          string
	Threshold         float64
	Severity          string
	WindowMinutes     int
	SustainedMinutes  int
	CooldownMinutes   int
	Enabled           bool
	NotifyEmail       bool
	WindowProvided    bool
	SustainedProvided bool
	CooldownProvided  bool
	SeverityProvided  bool
	EnabledProvided   bool
	NotifyProvided    bool
}

type pricingIntervalRequest struct {
	MinTokens            int      "json:\"min_tokens\""
	MaxTokens            *int     "json:\"max_tokens\""
	TierLabel            string   "json:\"tier_label\""
	InputPrice           *float64 "json:\"input_price\""
	OutputPrice          *float64 "json:\"output_price\""
	CacheWritePrice      *float64 "json:\"cache_write_price\""
	CacheWrite1hPrice    *float64 "json:\"cache_write_1h_price\""
	CacheWrite12hPrice   *float64 "json:\"cache_write_12h_price\""
	CacheReadPrice       *float64 "json:\"cache_read_price\""
	InputMultiplier      *float64 "json:\"input_multiplier\" binding:\"omitempty,gt=0\""
	OutputMultiplier     *float64 "json:\"output_multiplier\" binding:\"omitempty,gt=0\""
	CacheWriteMultiplier *float64 "json:\"cache_write_multiplier\" binding:\"omitempty,gt=0\""
	CacheReadMultiplier  *float64 "json:\"cache_read_multiplier\" binding:\"omitempty,gt=0\""
	PerRequestPrice      *float64 "json:\"per_request_price\""
	SortOrder            int      "json:\"sort_order\""
}

type pricingIntervalResponse struct {
	ID                   int64    "json:\"id\""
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
	SortOrder            int      "json:\"sort_order\""
}
