// Field layouts and tags reconstructed from the deployed amd64 Go type metadata.
package handler

import (
	model "github.com/Wei-Shaw/sub2api/internal/model"
	time "time"
)

type vendorCreateScheduledTestPlanRequest struct {
	AccountID      int64  `json:"account_id" binding:"required"`
	ModelID        string `json:"model_id"`
	CronExpression string `json:"cron_expression" binding:"required"`
	Enabled        *bool  `json:"enabled"`
	MaxResults     int    `json:"max_results"`
	AutoRecover    *bool  `json:"auto_recover"`
}

type vendorManagedPolicyTemplate struct {
	ID             int64                      `json:"id"`
	Name           string                     `json:"name"`
	Description    *string                    `json:"description,omitempty"`
	GroupIDs       []int64                    `json:"group_ids"`
	Policy         model.PolicyTemplatePolicy `json:"policy"`
	AccountOptions map[string]interface{}     `json:"account_options,omitempty"`
	Type           string                     `json:"type,omitempty"`
	IsDefault      bool                       `json:"is_default"`
	CreatedAt      string                     `json:"created_at,omitempty"`
	UpdatedAt      string                     `json:"updated_at,omitempty"`
	Owned          bool                       `json:"owned"`
	ReadOnly       bool                       `json:"read_only"`
}

type vendorOnboardingIDsRequest struct {
	IDs []int64 `json:"ids" binding:"required"`
}

type vendorOnboardingQueueQuery struct {
	Status string `form:"status"`
	RuleID *int64 `form:"rule_id"`
	Limit  int    `form:"limit"`
	Offset int    `form:"offset"`
}

type vendorPoolSummaryResponse struct {
	Total                              int        `json:"total"`
	Available                          int        `json:"available"`
	Cooling                            int        `json:"cooling"`
	Error                              int        `json:"error"`
	CurrentConcurrency                 int        `json:"current_concurrency"`
	ConcurrencyAvailable               bool       `json:"concurrency_available"`
	CurrentRPM                         *int       `json:"current_rpm"`
	RPMAvailable                       bool       `json:"rpm_available"`
	RPMWindow                          string     `json:"rpm_window"`
	RPMWindowStartedAt                 time.Time  `json:"rpm_window_started_at"`
	RPMWindowEndsAt                    time.Time  `json:"rpm_window_ends_at"`
	RPMObservedAt                      time.Time  `json:"rpm_observed_at"`
	SuccessCount24h                    int64      `json:"success_count_24h"`
	FailureCount24h                    int64      `json:"failure_count_24h"`
	SuccessRate24h                     *float64   `json:"success_rate_24h"`
	TodayCostTotal                     float64    `json:"today_cost_total"`
	Last7dCostTotal                    float64    `json:"last7d_cost_total"`
	TodayCostIncludingZeroOutputTotal  float64    `json:"today_cost_including_zero_output_total"`
	Last7dCostIncludingZeroOutputTotal float64    `json:"last7d_cost_including_zero_output_total"`
	UsageAvailable                     bool       `json:"usage_available"`
	UsageObservedAt                    *time.Time `json:"usage_observed_at,omitempty"`
	DailyQuotaTotal                    float64    `json:"daily_quota_total"`
	WeeklyQuotaTotal                   float64    `json:"weekly_quota_total"`
	PlatformOptions                    []string   `json:"platform_options"`
	TypeOptions                        []string   `json:"type_options"`
	StatusOptions                      []string   `json:"status_options"`
	ProtocolOptions                    []string   `json:"protocol_options"`
}

type vendorTimeWindow struct {
	Name  string
	Start time.Time
	End   time.Time
}

type vendorUpdateScheduledTestPlanRequest struct {
	ModelID        string `json:"model_id"`
	CronExpression string `json:"cron_expression"`
	Enabled        *bool  `json:"enabled"`
	MaxResults     int    `json:"max_results"`
	AutoRecover    *bool  `json:"auto_recover"`
}
