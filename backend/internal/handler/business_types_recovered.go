// Field layouts and tags reconstructed from the deployed amd64 Go type metadata.
package handler

import (
	service "github.com/Wei-Shaw/sub2api/internal/service"
	time "time"
)

type vendorAlertLogResponse struct {
	ID          int64      `json:"id"`
	CreatedAt   time.Time  `json:"created_at"`
	RequestID   string     `json:"request_id,omitempty"`
	Phase       string     `json:"phase,omitempty"`
	Type        string     `json:"type,omitempty"`
	ErrorOwner  string     `json:"error_owner,omitempty"`
	ErrorSource string     `json:"error_source,omitempty"`
	Severity    string     `json:"severity,omitempty"`
	StatusCode  int        `json:"status_code"`
	Platform    string     `json:"platform,omitempty"`
	Model       string     `json:"model,omitempty"`
	Message     string     `json:"message,omitempty"`
	Resolved    bool       `json:"resolved"`
	ResolvedAt  *time.Time `json:"resolved_at,omitempty"`
}

type vendorBrief struct {
	ID       int64  `json:"id"`
	Username string `json:"username"`
	Email    string `json:"email"`
	Status   string `json:"status"`
}

type vendorChannelResponse struct {
	ID                 int64   `json:"id"`
	Name               string  `json:"name"`
	Description        string  `json:"description"`
	Status             string  `json:"status"`
	BillingModelSource string  `json:"billing_model_source"`
	RestrictModels     bool    `json:"restrict_models"`
	GroupIDs           []int64 `json:"group_ids"`
	PricingCount       int     `json:"pricing_count"`
	ModelCount         int     `json:"model_count"`
	MappingCount       int     `json:"mapping_count"`
	CreatedAt          string  `json:"created_at"`
	UpdatedAt          string  `json:"updated_at"`
}

type vendorConsumerProfile struct {
	Linked                  bool                `json:"linked"`
	UserID                  int64               `json:"user_id,omitempty"`
	ReauthorizationRequired bool                `json:"reauthorization_required"`
	User                    *vendorConsumerUser `json:"user,omitempty"`
}

type vendorConsumerUser struct {
	ID       int64   `json:"id"`
	Email    string  `json:"email"`
	Username string  `json:"username"`
	Balance  float64 `json:"balance"`
	Status   string  `json:"status"`
}

type vendorGroupRequest struct {
	Name        string `json:"name" binding:"required"`
	Description string `json:"description"`
	Platform    string `json:"platform"`
	RPMLimit    int    `json:"rpm_limit" binding:"min=0"`
	Status      string `json:"status" binding:"omitempty,oneof=active disabled"`
}

type vendorLifecycleSummaryResponse struct {
	Range                        string                                 `json:"range"`
	StartAt                      *time.Time                             `json:"start_at,omitempty"`
	EndAt                        *time.Time                             `json:"end_at,omitempty"`
	Total                        int                                    `json:"total"`
	Healthy                      int                                    `json:"healthy"`
	Probation                    int                                    `json:"probation"`
	Suspect                      int                                    `json:"suspect"`
	RecoveryPending              int                                    `json:"recovery_pending"`
	HardFailed                   int                                    `json:"hard_failed"`
	ManualDisabled               int                                    `json:"manual_disabled"`
	FailureObserved              int                                    `json:"failure_observed"`
	RecoveryAttempts             int                                    `json:"recovery_attempts"`
	AverageAgeHours              float64                                `json:"average_age_hours"`
	AverageFailureAge            float64                                `json:"average_failure_age_hours"`
	TotalCreated                 int                                    `json:"total_created"`
	TotalBanned                  int                                    `json:"total_banned"`
	AvgSurvivalHours             float64                                `json:"avg_survival_hours"`
	SurvivalSampleSize           int                                    `json:"survival_sample_size"`
	AvgFirstRLHours              float64                                `json:"avg_first_rl_hours"`
	FirstRLSampleSize            int                                    `json:"first_rl_sample_size"`
	AvgRecoveryHours             float64                                `json:"avg_recovery_hours"`
	RecoverySampleSize           int                                    `json:"recovery_sample_size"`
	RecoveryRate                 float64                                `json:"recovery_rate"`
	RecoveredCount               int                                    `json:"recovered_count"`
	ByGroup                      []service.AccountLifecycleGroupStat    `json:"by_group"`
	CostMode                     service.AccountLifecycleCostMode       `json:"cost_mode"`
	TotalCost                    float64                                `json:"total_cost"`
	TotalCostIncludingZeroOutput float64                                `json:"total_cost_including_zero_output"`
	AverageCostPerAccount        float64                                `json:"average_cost_per_account"`
	AvgLifespanHours             float64                                `json:"avg_lifespan_hours"`
	LifespanSampleSize           int                                    `json:"lifespan_sample_size"`
	CostDistribution             []service.AccountLifecycleCostBand     `json:"cost_distribution"`
	SurvivalDistribution         []service.AccountLifecycleSurvivalBand `json:"survival_distribution"`
	ByVendor                     []service.AccountLifecycleVendorStat   `json:"by_vendor"`
}

type vendorManagedGroup struct {
	ID                      int64   `json:"id"`
	Name                    string  `json:"name"`
	Description             string  `json:"description,omitempty"`
	Platform                string  `json:"platform,omitempty"`
	RPMLimit                int     `json:"rpm_limit"`
	RateMultiplier          float64 `json:"rate_multiplier"`
	SubscriptionType        string  `json:"subscription_type,omitempty"`
	Exclusive               bool    `json:"exclusive"`
	VendorAssignable        bool    `json:"vendor_assignable"`
	AccountCount            int64   `json:"account_count"`
	ActiveAccountCount      int64   `json:"active_account_count"`
	RateLimitedAccountCount int64   `json:"rate_limited_account_count"`
	Status                  string  `json:"status,omitempty"`
	Owned                   bool    `json:"owned"`
	ReadOnly                bool    `json:"read_only"`
}

type vendorMetricsResponse struct {
	Window          string                        `json:"window"`
	StartAt         time.Time                     `json:"start_at"`
	EndAt           time.Time                     `json:"end_at"`
	RequestCount    int64                         `json:"request_count"`
	SuccessCount    int64                         `json:"success_count"`
	FailureCount    int64                         `json:"failure_count"`
	ErrorRate       float64                       `json:"error_rate"`
	TotalTokens     int64                         `json:"total_tokens"`
	TotalCost       float64                       `json:"total_cost"`
	ObservedCost    float64                       `json:"total_cost_including_zero_output"`
	AccountCount    int64                         `json:"account_count"`
	ErrorsAvailable bool                          `json:"errors_available"`
	Details         *service.AdminMetricsResponse `json:"details,omitempty"`
}

type vendorOnboardingLogsQuery struct {
	RuleID *int64 `form:"rule_id"`
	Limit  int    `form:"limit"`
	Offset int    `form:"offset"`
}

type vendorUsageResponse struct {
	Period                       string  `json:"period"`
	TotalCost                    float64 `json:"total_cost"`
	TotalCostIncludingZeroOutput float64 `json:"total_cost_including_zero_output"`
	AccountCount                 int64   `json:"account_count"`
}
