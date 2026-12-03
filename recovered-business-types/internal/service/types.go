// Reconstructed from the deployed linux/amd64 Go type descriptors.
package service

import (
	"time"
)

type AccountBillingSettingsUpdate struct {
	ProbeEnabled     *bool
	RateSyncEnabled  *bool
	GroupSyncEnabled *bool
	RateMultiplier   *float64
	SetName          bool
	SetNotes         bool
}

type AccountLifecycleAnalyticsRow struct {
	ID                             int64
	Name                           string
	Platform                       string
	Type                           string
	Status                         string
	CreatedAt                      time.Time
	UpdatedAt                      time.Time
	RateLimitedAt                  *time.Time
	RateLimitResetAt               *time.Time
	AccountCost                    float64
	AccountCostIncludingZeroOutput float64
	VendorID                       *int64
	VendorName                     string
	Groups                         []AccountLifecycleGroupRef
}

type AccountLifecycleCostBand struct {
	Label        string   "json:\"label\""
	AccountCount int      "json:\"account_count\""
	Ratio        float64  "json:\"ratio\""
	TotalCost    float64  "json:\"total_cost\""
	CostRatio    *float64 "json:\"cost_ratio\""
}

type AccountLifecycleGroupRef struct {
	ID   int64
	Name string
}

type AccountLifecycleGroupStat struct {
	GroupID            int64   "json:\"group_id\""
	GroupName          string  "json:\"group_name\""
	TotalCreated       int     "json:\"total_created\""
	TotalBanned        int     "json:\"total_banned\""
	AvgRecoveryHours   float64 "json:\"avg_recovery_hours\""
	RecoverySampleSize int     "json:\"recovery_sample_size\""
	RecoveredCount     int     "json:\"recovered_count\""
	FirstRLSampleSize  int     "json:\"first_rl_sample_size\""
}

type AccountLifecycleSurvivalBand struct {
	Label        string  "json:\"label\""
	AccountCount int     "json:\"account_count\""
	Ratio        float64 "json:\"ratio\""
}

type AccountLifecycleVendorStat struct {
	VendorID                     *int64   "json:\"vendor_id\""
	VendorName                   string   "json:\"vendor_name\""
	TotalCreated                 int      "json:\"total_created\""
	TotalBanned                  int      "json:\"total_banned\""
	TotalCost                    float64  "json:\"total_cost\""
	TotalCostIncludingZeroOutput float64  "json:\"total_cost_including_zero_output\""
	CostRatio                    *float64 "json:\"cost_ratio\""
	AccountRatio                 float64  "json:\"account_ratio\""
	AvgLifespanHours             float64  "json:\"avg_lifespan_hours\""
	LifespanSampleSize           int      "json:\"lifespan_sample_size\""
}

type AccountTotalCosts struct {
	Cost                            float64 "json:\"cost\""
	StandardCost                    float64 "json:\"standard_cost\""
	CostIncludingZeroOutput         float64 "json:\"cost_including_zero_output\""
	StandardCostIncludingZeroOutput float64 "json:\"standard_cost_including_zero_output\""
}

type BalanceChange struct {
	Old float64
	New float64
}

type BatchImageBalanceHoldResult struct {
	Applied       bool
	NewBalance    *float64
	FrozenBalance *float64
}

type BatchImagePricingSnapshot struct {
	BaseUnitPrice           float64
	GroupRateMultiplier     float64
	AccountRateMultiplier   float64
	BatchDiscountMultiplier float64
	HoldMultiplier          float64
	BillableUnitPrice       float64
	HoldUnitPrice           float64
	EstimatedCost           float64
	HoldAmount              float64
}

type BillingGroupInfo struct {
	Name        string "json:\"group_name\""
	Description string "json:\"group_description\""
}

type CNProviderBalanceEntry struct {
	Currency string  "json:\"currency\""
	Balance  float64 "json:\"balance\""
}

type CNProviderBalanceResult struct {
	Provider   string                   "json:\"provider\""
	Success    bool                     "json:\"success\""
	Balance    float64                  "json:\"balance\""
	Currency   string                   "json:\"currency,omitempty\""
	Balances   []CNProviderBalanceEntry "json:\"balances,omitempty\""
	Available  bool                     "json:\"available\""
	StatusCode int                      "json:\"status_code,omitempty\""
	FetchedAt  int64                    "json:\"fetched_at\""
	Persisted  bool                     "json:\"persisted\""
	Error      string                   "json:\"error,omitempty\""
}

type ChannelTimePricing struct {
	Timezone     string                     "json:\"timezone\""
	WeekdaysOnly bool                       "json:\"weekdays_only,omitempty\""
	Periods      []ChannelTimePricingPeriod "json:\"periods\""
}

type ChannelTimePricingPeriod struct {
	StartTime  string  "json:\"start_time\""
	EndTime    string  "json:\"end_time\""
	Multiplier float64 "json:\"multiplier\""
}

type ContextPricingTier struct {
	MinTokens     int
	MaxTokens     *int
	Label         string
	Input         *float64
	Output        *float64
	CacheWrite    *float64
	CacheWrite1h  *float64
	CacheWrite12h *float64
	CacheRead     *float64
}

type CostBreakdown struct {
	InputCost                 float64
	ImageInputCost            float64
	OutputCost                float64
	ImageOutputCost           float64
	CacheCreationCost         float64
	CacheCreation5mCost       float64
	CacheCreation1hCost       float64
	CacheCreationCostsKnown   bool
	CacheReadCost             float64
	TotalCost                 float64
	ActualCost                float64
	BillingMode               string
	LongContextBillingApplied bool
	PricingSnapshot           *PricingSnapshot "json:\"pricing_snapshot,omitempty\""
}

type GroupModelCapacity struct {
	GroupID             int64            "json:\"group_id\""
	GroupName           string           "json:\"group_name\""
	Platform            string           "json:\"platform\""
	Model               string           "json:\"model\""
	TotalAccounts       int64            "json:\"total_accounts\""
	SchedulableAccounts int64            "json:\"schedulable_accounts\""
	SingleAccountRisk   bool             "json:\"single_account_risk\""
	ZeroCapacity        bool             "json:\"zero_capacity\""
	BlockedReasonCounts map[string]int64 "json:\"blocked_reason_counts\""
}

type NotificationEmailEventInfo struct {
	Event        string   "json:\"event\""
	Label        string   "json:\"label\""
	Description  string   "json:\"description\""
	Category     string   "json:\"category\""
	Optional     bool     "json:\"optional\""
	Placeholders []string "json:\"placeholders\""
}

type NotificationEmailPreview struct {
	Subject string "json:\"subject\""
	HTML    string "json:\"html\""
}

type NotificationEmailPreviewInput struct {
	Event     string            "json:\"event\""
	Locale    string            "json:\"locale\""
	Subject   string            "json:\"subject\""
	HTML      string            "json:\"html\""
	Variables map[string]string "json:\"variables,omitempty\""
}

type NotificationEmailSendInput struct {
	Event            string
	Locale           string
	RecipientEmail   string
	RecipientName    string
	UserID           int64
	SourceType       string
	SourceID         string
	ReminderKey      string
	Variables        map[string]string
	RawHTMLVariables map[string]string
}

type NotificationEmailTemplate struct {
	Event        string     "json:\"event\""
	Locale       string     "json:\"locale\""
	Subject      string     "json:\"subject\""
	HTML         string     "json:\"html\""
	IsCustom     bool       "json:\"is_custom\""
	UpdatedAt    *time.Time "json:\"updated_at,omitempty\""
	Placeholders []string   "json:\"placeholders\""
}

type NotificationEmailUnsubscribeResult struct {
	Event string "json:\"event\""
	Email string "json:\"email\""
	Done  bool   "json:\"done\""
}

type OpsAlertEvent struct {
	ID             int64                  "json:\"id\""
	RuleID         int64                  "json:\"rule_id\""
	Severity       string                 "json:\"severity\""
	Status         string                 "json:\"status\""
	Title          string                 "json:\"title\""
	Description    string                 "json:\"description\""
	MetricValue    *float64               "json:\"metric_value,omitempty\""
	ThresholdValue *float64               "json:\"threshold_value,omitempty\""
	Dimensions     map[string]interface{} "json:\"dimensions,omitempty\""
	FiredAt        time.Time              "json:\"fired_at\""
	ResolvedAt     *time.Time             "json:\"resolved_at,omitempty\""
	EmailSent      bool                   "json:\"email_sent\""
	CreatedAt      time.Time              "json:\"created_at\""
}

type OpsAlertEventFilter struct {
	Limit         int
	BeforeFiredAt *time.Time
	BeforeID      *int64
	Status        string
	Severity      string
	EmailSent     *bool
	StartTime     *time.Time
	EndTime       *time.Time
	Platform      string
	GroupID       *int64
}

type OpsAlertRule struct {
	ID               int64                  "json:\"id\""
	Name             string                 "json:\"name\""
	Description      string                 "json:\"description\""
	Enabled          bool                   "json:\"enabled\""
	Severity         string                 "json:\"severity\""
	MetricType       string                 "json:\"metric_type\""
	Operator         string                 "json:\"operator\""
	Threshold        float64                "json:\"threshold\""
	WindowMinutes    int                    "json:\"window_minutes\""
	SustainedMinutes int                    "json:\"sustained_minutes\""
	CooldownMinutes  int                    "json:\"cooldown_minutes\""
	NotifyEmail      bool                   "json:\"notify_email\""
	Filters          map[string]interface{} "json:\"filters,omitempty\""
	LastTriggeredAt  *time.Time             "json:\"last_triggered_at,omitempty\""
	CreatedAt        time.Time              "json:\"created_at\""
	UpdatedAt        time.Time              "json:\"updated_at\""
}

type OpsAlertSilence struct {
	ID        int64     "json:\"id\""
	RuleID    int64     "json:\"rule_id\""
	Platform  string    "json:\"platform\""
	GroupID   *int64    "json:\"group_id,omitempty\""
	Region    *string   "json:\"region,omitempty\""
	Until     time.Time "json:\"until\""
	Reason    string    "json:\"reason\""
	CreatedBy *int64    "json:\"created_by,omitempty\""
	CreatedAt time.Time "json:\"created_at\""
}

type OpsAlertSilenceEntry struct {
	RuleID       *int64   "json:\"rule_id,omitempty\""
	Severities   []string "json:\"severities,omitempty\""
	UntilRFC3339 string   "json:\"until_rfc3339\""
	Reason       string   "json:\"reason\""
}

type OpsAlertSilencingSettings struct {
	Enabled            bool                   "json:\"enabled\""
	GlobalUntilRFC3339 string                 "json:\"global_until_rfc3339\""
	GlobalReason       string                 "json:\"global_reason\""
	Entries            []OpsAlertSilenceEntry "json:\"entries,omitempty\""
}

type OpsEmailAlertConfig struct {
	Enabled               bool     "json:\"enabled\""
	Recipients            []string "json:\"recipients\""
	MinSeverity           string   "json:\"min_severity\""
	RateLimitPerHour      int      "json:\"rate_limit_per_hour\""
	BatchingWindowSeconds int      "json:\"batching_window_seconds\""
	IncludeResolvedAlerts bool     "json:\"include_resolved_alerts\""
}

type PaymentConfig struct {
	Enabled                       bool                "json:\"enabled\""
	MinAmount                     float64             "json:\"min_amount\""
	MaxAmount                     float64             "json:\"max_amount\""
	DailyLimit                    float64             "json:\"daily_limit\""
	OrderTimeoutMin               int                 "json:\"order_timeout_minutes\""
	MaxPendingOrders              int                 "json:\"max_pending_orders\""
	EnabledTypes                  []string            "json:\"enabled_payment_types\""
	BalanceDisabled               bool                "json:\"balance_disabled\""
	BalanceRechargeMultiplier     float64             "json:\"balance_recharge_multiplier\""
	SubscriptionUSDToCNYRate      float64             "json:\"subscription_usd_to_cny_rate\""
	RechargeFeeRate               float64             "json:\"recharge_fee_rate\""
	RechargeBonusTiers            []RechargeBonusTier "json:\"recharge_bonus_tiers\""
	RechargeBonusMode             string              "json:\"recharge_bonus_mode\""
	RechargeBonusNotice           string              "json:\"recharge_bonus_notice\""
	LoadBalanceStrategy           string              "json:\"load_balance_strategy\""
	ProductNamePrefix             string              "json:\"product_name_prefix\""
	ProductNameSuffix             string              "json:\"product_name_suffix\""
	HelpImageURL                  string              "json:\"help_image_url\""
	HelpText                      string              "json:\"help_text\""
	StripePublishableKey          string              "json:\"stripe_publishable_key,omitempty\""
	CancelRateLimitEnabled        bool                "json:\"cancel_rate_limit_enabled\""
	CancelRateLimitMax            int                 "json:\"cancel_rate_limit_max\""
	CancelRateLimitWindow         int                 "json:\"cancel_rate_limit_window\""
	CancelRateLimitUnit           string              "json:\"cancel_rate_limit_unit\""
	CancelRateLimitMode           string              "json:\"cancel_rate_limit_window_mode\""
	AlipayForceQRCode             bool                "json:\"alipay_force_qrcode\""
	AlipayMobilePrecreateDeepLink bool                "json:\"alipay_mobile_precreate_deep_link\""
}

type PlazaOfficialPricing struct {
	InputPrice         *float64
	OutputPrice        *float64
	CacheWritePrice    *float64
	CacheWrite1hPrice  *float64
	CacheWrite12hPrice *float64
	CacheReadPrice     *float64
	Intervals          []PricingInterval
}

type PricingInterval struct {
	ID                   int64     "json:\"id,omitempty\""
	PricingID            int64     "json:\"pricing_id,omitempty\""
	MinTokens            int       "json:\"min_tokens\""
	MaxTokens            *int      "json:\"max_tokens\""
	TierLabel            string    "json:\"tier_label\""
	InputPrice           *float64  "json:\"input_price\""
	OutputPrice          *float64  "json:\"output_price\""
	CacheWritePrice      *float64  "json:\"cache_write_price\""
	CacheWrite1hPrice    *float64  "json:\"cache_write_1h_price\""
	CacheWrite12hPrice   *float64  "json:\"cache_write_12h_price\""
	CacheReadPrice       *float64  "json:\"cache_read_price\""
	InputMultiplier      *float64  "json:\"input_multiplier\""
	OutputMultiplier     *float64  "json:\"output_multiplier\""
	CacheWriteMultiplier *float64  "json:\"cache_write_multiplier\""
	CacheReadMultiplier  *float64  "json:\"cache_read_multiplier\""
	PerRequestPrice      *float64  "json:\"per_request_price\""
	SortOrder            int       "json:\"sort_order\""
	CreatedAt            time.Time "json:\"created_at,omitempty\""
	UpdatedAt            time.Time "json:\"updated_at,omitempty\""
}

type PricingSnapshot struct {
	Version           int                  "json:\"version\""
	Source            string               "json:\"source\""
	Model             string               "json:\"model\""
	CapturedAt        time.Time            "json:\"captured_at\""
	Standard          PricingSnapshotRates "json:\"standard\""
	Effective         PricingSnapshotRates "json:\"effective\""
	InputPrice        *float64             "json:\"-\""
	OutputPrice       *float64             "json:\"-\""
	CacheWrite5mPrice *float64             "json:\"-\""
	CacheWrite1hPrice *float64             "json:\"-\""
	CacheReadPrice    *float64             "json:\"-\""
}

type PricingSnapshotRates struct {
	Input        *float64 "json:\"input,omitempty\""
	Output       *float64 "json:\"output,omitempty\""
	CacheWrite5m *float64 "json:\"cache_write_5m,omitempty\""
	CacheWrite1h *float64 "json:\"cache_write_1h,omitempty\""
	CacheRead    *float64 "json:\"cache_read,omitempty\""
	ImageInput   *float64 "json:\"image_input,omitempty\""
	ImageOutput  *float64 "json:\"image_output,omitempty\""
}

type RechargeBonusTier struct {
	MinAmount    float64 "json:\"min_amount\""
	BonusPercent float64 "json:\"bonus_percent\""
}

type TimePricingPeriod struct {
	StartTime  string
	EndTime    string
	Multiplier float64
}

type TimePricingSchedule struct {
	Timezone     string
	WeekdaysOnly bool
	Periods      []TimePricingPeriod
}

type UpdatePaymentConfigRequest struct {
	Enabled                       *bool                "json:\"enabled\""
	MinAmount                     *float64             "json:\"min_amount\""
	MaxAmount                     *float64             "json:\"max_amount\""
	DailyLimit                    *float64             "json:\"daily_limit\""
	OrderTimeoutMin               *int                 "json:\"order_timeout_minutes\""
	MaxPendingOrders              *int                 "json:\"max_pending_orders\""
	EnabledTypes                  []string             "json:\"enabled_payment_types\""
	BalanceDisabled               *bool                "json:\"balance_disabled\""
	BalanceRechargeMultiplier     *float64             "json:\"balance_recharge_multiplier\""
	SubscriptionUSDToCNYRate      *float64             "json:\"subscription_usd_to_cny_rate\""
	RechargeFeeRate               *float64             "json:\"recharge_fee_rate\""
	RechargeBonusTiers            *[]RechargeBonusTier "json:\"recharge_bonus_tiers\""
	RechargeBonusMode             *string              "json:\"recharge_bonus_mode\""
	RechargeBonusNotice           *string              "json:\"recharge_bonus_notice\""
	LoadBalanceStrategy           *string              "json:\"load_balance_strategy\""
	ProductNamePrefix             *string              "json:\"product_name_prefix\""
	ProductNameSuffix             *string              "json:\"product_name_suffix\""
	HelpImageURL                  *string              "json:\"help_image_url\""
	HelpText                      *string              "json:\"help_text\""
	CancelRateLimitEnabled        *bool                "json:\"cancel_rate_limit_enabled\""
	CancelRateLimitMax            *int                 "json:\"cancel_rate_limit_max\""
	CancelRateLimitWindow         *int                 "json:\"cancel_rate_limit_window\""
	CancelRateLimitUnit           *string              "json:\"cancel_rate_limit_unit\""
	CancelRateLimitMode           *string              "json:\"cancel_rate_limit_window_mode\""
	AlipayForceQRCode             *bool                "json:\"alipay_force_qrcode\""
	AlipayMobilePrecreateDeepLink *bool                "json:\"alipay_mobile_precreate_deep_link\""
	VisibleMethodAlipaySource     *string              "json:\"payment_visible_method_alipay_source\""
	VisibleMethodWxpaySource      *string              "json:\"payment_visible_method_wxpay_source\""
	VisibleMethodAlipayEnabled    *bool                "json:\"payment_visible_method_alipay_enabled\""
	VisibleMethodWxpayEnabled     *bool                "json:\"payment_visible_method_wxpay_enabled\""
}

type UsageBillingLaneStats struct {
	SingleApplies   uint64
	Batches         uint64
	BatchedCommands uint64
	BatchFallbacks  uint64
	MaxBatchSize    uint64
}

type WeChatPaymentResumeClaims struct {
	TokenType   string "json:\"tk,omitempty\""
	OpenID      string "json:\"openid\""
	PaymentType string "json:\"pt,omitempty\""
	Amount      string "json:\"amt,omitempty\""
	OrderType   string "json:\"ot,omitempty\""
	PlanID      int64  "json:\"pid,omitempty\""
	RedirectTo  string "json:\"rd,omitempty\""
	Scope       string "json:\"scp,omitempty\""
	IssuedAt    int64  "json:\"iat\""
	ExpiresAt   int64  "json:\"exp,omitempty\""
}

type notificationEmailOfficialTemplate struct {
	Subject string
	HTML    string
}

type notificationEmailStoredTemplate struct {
	Subject   string    "json:\"subject\""
	HTML      string    "json:\"html\""
	UpdatedAt time.Time "json:\"updated_at\""
}

type notificationEmailUnsubscribeClaims struct {
	Email string "json:\"email\""
	Event string "json:\"event\""
	Exp   int64  "json:\"exp\""
}

type opsAlertRuleState struct {
	LastEvaluatedAt     time.Time
	ConsecutiveBreaches int
}

type paymentFulfillmentLease struct {
	version time.Time
}

type paymentOrderProviderSnapshot struct {
	SchemaVersion      int
	ProviderInstanceID string
	ProviderKey        string
	PaymentMode        string
	MerchantAppID      string
	MerchantID         string
	Currency           string
}

type refundPendingAuditDetail struct {
	RefundID            string  "json:\"refundID\""
	RefundAmount        float64 "json:\"refundAmount\""
	Reason              string  "json:\"reason\""
	Force               bool    "json:\"force\""
	DeductionRollbackOK bool    "json:\"deductionRollbackOK,omitempty\""
	DeductionHeld       bool    "json:\"deductionHeld,omitempty\""
	DeductionType       string  "json:\"deductionType,omitempty\""
	BalanceDeducted     float64 "json:\"balanceDeducted\""
	SubDaysDeducted     int     "json:\"subDaysDeducted\""
	SubscriptionID      int64   "json:\"subscriptionID,omitempty\""
	requestedAt         time.Time
}
