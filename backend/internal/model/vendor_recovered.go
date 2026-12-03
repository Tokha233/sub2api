// These field names, types, ordering and tags come from the deployed Go runtime metadata.
package model

import "time"

type Vendor struct {
	ID                int64     `json:"id"`
	Username          string    `json:"username"`
	Email             string    `json:"email"`
	Status            string    `json:"status"`
	PasswordHash      string    `json:"-"`
	CreatedAt         time.Time `json:"created_at"`
	UpdatedAt         time.Time `json:"updated_at"`
	PolicyTemplateIDs []int64   `json:"policy_template_ids,omitempty"`
	CCTemplateIDs     []int64   `json:"cc_template_ids,omitempty"`
	GroupIDs          []int64   `json:"group_ids,omitempty"`
	ProxyIDs          []int64   `json:"proxy_ids,omitempty"`
}

type VendorAccountLifecycle struct {
	AccountID                int64      `json:"account_id"`
	VendorID                 int64      `json:"vendor_id"`
	ReviewStatus             string     `json:"review_status"`
	SuspensionSource         *string    `json:"suspension_source,omitempty"`
	LastCredentialRotationAt *time.Time `json:"last_credential_rotation_at,omitempty"`
	RetiredAt                *time.Time `json:"retired_at,omitempty"`
	CreatedAt                time.Time  `json:"created_at"`
	UpdatedAt                time.Time  `json:"updated_at"`
}

type VendorAccountSummary struct {
	ID                           int64      `json:"id"`
	Name                         string     `json:"name"`
	Platform                     string     `json:"platform"`
	Type                         string     `json:"type"`
	Protocol                     string     `json:"protocol"`
	Status                       string     `json:"status"`
	ErrorMessage                 string     `json:"error_message,omitempty"`
	RateLimitedAt                *time.Time `json:"rate_limited_at,omitempty"`
	RateLimitResetAt             *time.Time `json:"rate_limit_reset_at,omitempty"`
	OverloadUntil                *time.Time `json:"overload_until,omitempty"`
	TempUnschedulableUntil       *time.Time `json:"temp_unschedulable_until,omitempty"`
	TempUnschedulableReason      string     `json:"temp_unschedulable_reason,omitempty"`
	SuccessCount24h              int64      `json:"success_count_24h"`
	FailureCount24h              int64      `json:"failure_count_24h"`
	LimitedCount24h              int64      `json:"limited_count_24h"`
	SuccessRate24h               *float64   `json:"success_rate_24h,omitempty"`
	CurrentRPM                   *int       `json:"current_rpm,omitempty"`
	CurrentConcurrency           *int       `json:"current_concurrency,omitempty"`
	MaxSessions                  *int       `json:"max_sessions,omitempty"`
	BaseRPM                      *int       `json:"base_rpm,omitempty"`
	SessionIdleTimeoutMinutes    *int       `json:"session_idle_timeout_minutes,omitempty"`
	ActiveSessions               *int       `json:"active_sessions,omitempty"`
	DisguiseEnabled              bool       `json:"disguise_enabled"`
	TodayCost                    *float64   `json:"today_cost,omitempty"`
	TotalCost                    *float64   `json:"total_cost,omitempty"`
	TodayCostIncludingZeroOutput *float64   `json:"today_cost_including_zero_output,omitempty"`
	TotalCostIncludingZeroOutput *float64   `json:"total_cost_including_zero_output,omitempty"`
	ParentAccountID              *int64     `json:"parent_account_id,omitempty"`
	ProxyID                      *int64     `json:"proxy_id,omitempty"`
	QuotaLimit                   *float64   `json:"quota_limit,omitempty"`
	QuotaDailyLimit              *float64   `json:"quota_daily_limit,omitempty"`
	QuotaWeeklyLimit             *float64   `json:"quota_weekly_limit,omitempty"`
	Schedulable                  *bool      `json:"schedulable,omitempty"`
	Concurrency                  *int       `json:"concurrency,omitempty"`
	Priority                     *int       `json:"priority,omitempty"`
	GroupIDs                     []int64    `json:"group_ids,omitempty"`
	LastUsedAt                   *time.Time `json:"last_used_at,omitempty"`
	CreatedAt                    *time.Time `json:"created_at,omitempty"`
	OwnerVendorID                *int64     `json:"owner_vendor_id,omitempty"`
	OwnerUsername                string     `json:"owner_username,omitempty"`
	ReadOnly                     bool       `json:"read_only,omitempty"`
}

type VendorAuditLog struct {
	ID           int64                  `json:"id"`
	VendorID     int64                  `json:"vendor_id"`
	Action       string                 `json:"action"`
	ResourceType string                 `json:"resource_type"`
	ResourceID   *int64                 `json:"resource_id,omitempty"`
	Metadata     map[string]interface{} `json:"metadata"`
	CreatedAt    time.Time              `json:"created_at"`
}

type VendorGrantedResources struct {
	Groups          []*VendorResourceOption `json:"groups"`
	Proxies         []*VendorResourceOption `json:"proxies"`
	PolicyTemplates []*VendorResourceOption `json:"policy_templates"`
	CCTemplates     []*VendorResourceOption `json:"cc_templates"`
}

type VendorGrants struct {
	PolicyTemplateIDs []int64 `json:"policy_template_ids"`
	CCTemplateIDs     []int64 `json:"cc_template_ids"`
	GroupIDs          []int64 `json:"group_ids"`
	ProxyIDs          []int64 `json:"proxy_ids"`
}

type VendorManagedAccount struct {
	ID                             int64                        `json:"id"`
	Name                           string                       `json:"name"`
	Notes                          *string                      `json:"notes,omitempty"`
	Platform                       string                       `json:"platform"`
	Type                           string                       `json:"type"`
	ParentAccountID                *int64                       `json:"parent_account_id,omitempty"`
	Extra                          map[string]interface{}       `json:"extra,omitempty"`
	CredentialSettings             map[string]interface{}       `json:"credential_settings,omitempty"`
	CredentialSettingsStatus       map[string]bool              `json:"credential_settings_status,omitempty"`
	ProxyID                        *int64                       `json:"proxy_id,omitempty"`
	CCTemplateID                   *int64                       `json:"cc_template_id,omitempty"`
	GroupIDs                       []int64                      `json:"group_ids"`
	Concurrency                    int                          `json:"concurrency"`
	Priority                       int                          `json:"priority"`
	RateMultiplier                 *float64                     `json:"rate_multiplier,omitempty"`
	LoadFactor                     *int                         `json:"load_factor,omitempty"`
	AutoPauseOnExpired             bool                         `json:"auto_pause_on_expired"`
	UpstreamBillingProbeEnabled    bool                         `json:"upstream_billing_probe_enabled"`
	UpstreamBillingRateSyncEnabled bool                         `json:"upstream_billing_rate_sync_enabled"`
	Status                         string                       `json:"status"`
	Schedulable                    bool                         `json:"schedulable"`
	ErrorMessage                   string                       `json:"error_message,omitempty"`
	LastUsedAt                     *time.Time                   `json:"last_used_at,omitempty"`
	ExpiresAt                      *time.Time                   `json:"expires_at,omitempty"`
	ReviewStatus                   string                       `json:"review_status"`
	SuspensionSource               *string                      `json:"suspension_source,omitempty"`
	LastCredentialRotationAt       *time.Time                   `json:"last_credential_rotation_at,omitempty"`
	RetiredAt                      *time.Time                   `json:"retired_at,omitempty"`
	CreatedAt                      time.Time                    `json:"created_at"`
	UpdatedAt                      time.Time                    `json:"updated_at"`
	OpenCodeGoUsage                *VendorOpenCodeGoUsageState  `json:"opencode_go_usage,omitempty"`
	OllamaCloudUsage               *VendorOllamaCloudUsageState `json:"ollama_cloud_usage,omitempty"`
	Overwritten                    bool                         `json:"overwritten,omitempty"`
	RestoredFromArchive            bool                         `json:"restored_from_archive,omitempty"`
}

type VendorManagedProxy struct {
	RoutingAvailable *bool      `json:"routing_available,omitempty"`
	ID               int64      `json:"id"`
	Name             string     `json:"name"`
	Protocol         string     `json:"protocol"`
	Host             string     `json:"host"`
	Port             int        `json:"port"`
	Status           string     `json:"status"`
	ExpiresAt        *time.Time `json:"expires_at,omitempty"`
	ExpiryWarnDays   int        `json:"expiry_warn_days"`
	Owned            bool       `json:"owned"`
	ReadOnly         bool       `json:"read_only"`
	CreatedAt        time.Time  `json:"created_at"`
	UpdatedAt        time.Time  `json:"updated_at"`
}

type VendorOllamaCloudUsageData struct {
	Plan     string                        `json:"plan,omitempty"`
	FiveHour *VendorOllamaCloudUsageWindow `json:"five_hour,omitempty"`
	SevenDay *VendorOllamaCloudUsageWindow `json:"seven_day,omitempty"`
	Balance  string                        `json:"balance,omitempty"`
	Models   []VendorOllamaCloudUsageModel `json:"models,omitempty"`
}

type VendorOllamaCloudUsageModel struct {
	Model    string `json:"model"`
	Window   string `json:"window"`
	Requests int64  `json:"requests"`
}

type VendorOllamaCloudUsageSnapshot struct {
	Status        string                      `json:"status"`
	Data          *VendorOllamaCloudUsageData `json:"data,omitempty"`
	FetchedAt     *time.Time                  `json:"fetched_at,omitempty"`
	LastAttemptAt time.Time                   `json:"last_attempt_at"`
	NextRefreshAt time.Time                   `json:"next_refresh_at"`
	FailureCount  int                         `json:"failure_count,omitempty"`
	HTTPStatus    int                         `json:"http_status,omitempty"`
	LastError     string                      `json:"last_error,omitempty"`
}

type VendorOllamaCloudUsageState struct {
	AccountID               int64                           `json:"account_id"`
	Eligible                bool                            `json:"eligible"`
	Configured              bool                            `json:"configured"`
	AutoRefreshEnabled      bool                            `json:"auto_refresh_enabled"`
	EncryptionKeyConfigured bool                            `json:"encryption_key_configured"`
	Snapshot                *VendorOllamaCloudUsageSnapshot `json:"snapshot,omitempty"`
}

type VendorOllamaCloudUsageWindow struct {
	UsedPercent float64    `json:"used_percent"`
	ResetAt     *time.Time `json:"reset_at,omitempty"`
	ResetText   string     `json:"reset_text,omitempty"`
}

type VendorOpenCodeGoUsageData struct {
	Rolling VendorOpenCodeGoUsageWindow `json:"rolling"`
	Weekly  VendorOpenCodeGoUsageWindow `json:"weekly"`
	Monthly VendorOpenCodeGoUsageWindow `json:"monthly"`
}

type VendorOpenCodeGoUsageSnapshot struct {
	Status        string                     `json:"status"`
	Data          *VendorOpenCodeGoUsageData `json:"data,omitempty"`
	FetchedAt     *time.Time                 `json:"fetched_at,omitempty"`
	LastAttemptAt time.Time                  `json:"last_attempt_at"`
	NextRefreshAt time.Time                  `json:"next_refresh_at"`
	FailureCount  int                        `json:"failure_count,omitempty"`
	HTTPStatus    int                        `json:"http_status,omitempty"`
	LastError     string                     `json:"last_error,omitempty"`
}

type VendorOpenCodeGoUsageState struct {
	AccountID          int64                          `json:"account_id"`
	Eligible           bool                           `json:"eligible"`
	AutoRefreshEnabled bool                           `json:"auto_refresh_enabled"`
	Snapshot           *VendorOpenCodeGoUsageSnapshot `json:"snapshot,omitempty"`
}

type VendorOpenCodeGoUsageWindow struct {
	Status   string    `json:"status"`
	Percent  float64   `json:"percent"`
	ResetsAt time.Time `json:"resets_at"`
}

type VendorProxySummary struct {
	RoutingAvailable     *bool      `json:"routing_available,omitempty"`
	ID                   int64      `json:"id"`
	Name                 string     `json:"name"`
	Protocol             string     `json:"protocol"`
	Host                 string     `json:"host"`
	Port                 int        `json:"port"`
	Status               string     `json:"status"`
	CreatedAt            *time.Time `json:"created_at,omitempty"`
	UpdatedAt            *time.Time `json:"updated_at,omitempty"`
	ExpiresAt            *time.Time `json:"expires_at,omitempty"`
	ExpiryWarnDays       int        `json:"expiry_warn_days,omitempty"`
	AccountCount         int64      `json:"account_count"`
	BannedAccountCount   int64      `json:"banned_account_count,omitempty"`
	HasBannedAccount     bool       `json:"has_banned_account,omitempty"`
	HealthStatus         string     `json:"health_status,omitempty"`
	HealthReason         string     `json:"health_reason,omitempty"`
	ConsecutiveFailures  int        `json:"consecutive_failures,omitempty"`
	ConsecutiveSuccesses int        `json:"consecutive_successes,omitempty"`
	LastFailureAt        *time.Time `json:"last_failure_at,omitempty"`
	LastSuccessAt        *time.Time `json:"last_success_at,omitempty"`
	LastProbeAt          *time.Time `json:"last_probe_at,omitempty"`
	NextProbeAt          *time.Time `json:"next_probe_at,omitempty"`
	FrozenAt             *time.Time `json:"frozen_at,omitempty"`
	FreezeSource         string     `json:"freeze_source,omitempty"`
	LatencyMs            *int64     `json:"latency_ms,omitempty"`
	LatencyStatus        string     `json:"latency_status,omitempty"`
	LatencyMessage       string     `json:"latency_message,omitempty"`
	IPAddress            string     `json:"ip_address,omitempty"`
	Country              string     `json:"country,omitempty"`
	CountryCode          string     `json:"country_code,omitempty"`
	Region               string     `json:"region,omitempty"`
	City                 string     `json:"city,omitempty"`
	ISP                  string     `json:"isp,omitempty"`
	Org                  string     `json:"org,omitempty"`
	ASN                  string     `json:"asn,omitempty"`
	IsMobile             bool       `json:"is_mobile,omitempty"`
	IsProxy              bool       `json:"is_proxy,omitempty"`
	IsHosting            bool       `json:"is_hosting,omitempty"`
	IsDatacenter         bool       `json:"is_datacenter,omitempty"`
	IsResidential        *bool      `json:"is_residential,omitempty"`
	IsVPN                bool       `json:"is_vpn,omitempty"`
	IsTor                bool       `json:"is_tor,omitempty"`
	IsCrawler            bool       `json:"is_crawler,omitempty"`
	IsAbuser             bool       `json:"is_abuser,omitempty"`
	TrustScore           *int       `json:"trust_score,omitempty"`
	AbuserScore          string     `json:"abuser_score,omitempty"`
	RepThreat            *int       `json:"rep_threat,omitempty"`
	CIDR                 string     `json:"cidr,omitempty"`
	IsBroadcast          *bool      `json:"is_broadcast,omitempty"`
	ASNKind              string     `json:"asn_kind,omitempty"`
	RPKIStatus           string     `json:"rpki_status,omitempty"`
	IPSource             string     `json:"ip_source,omitempty"`
	CompanyType          string     `json:"company_type,omitempty"`
	CompanyName          string     `json:"company_name,omitempty"`
	DatacenterName       string     `json:"datacenter_name,omitempty"`
	Timezone             string     `json:"timezone,omitempty"`
	RDNS                 string     `json:"rdns,omitempty"`
	RiskSource           string     `json:"risk_source,omitempty"`
	RiskCheckedAt        *int64     `json:"risk_checked_at,omitempty"`
	PurityStatus         string     `json:"purity_status,omitempty"`
	PuritySummary        string     `json:"purity_summary,omitempty"`
	PurityChecked        *int64     `json:"purity_checked,omitempty"`
	QualityStatus        string     `json:"quality_status,omitempty"`
	QualityScore         *int       `json:"quality_score,omitempty"`
	QualityGrade         string     `json:"quality_grade,omitempty"`
	QualitySummary       string     `json:"quality_summary,omitempty"`
	QualityChecked       *int64     `json:"quality_checked,omitempty"`
}

type VendorResourceOption struct {
	ID       int64  `json:"id"`
	Name     string `json:"name"`
	Kind     string `json:"kind"`
	Platform string `json:"platform,omitempty"`
	Status   string `json:"status,omitempty"`
	Owned    bool   `json:"owned"`
	ReadOnly bool   `json:"read_only"`
}

type VendorSelfServicePolicy struct {
	VendorID                 int64     `json:"vendor_id"`
	CanCreateAccounts        bool      `json:"can_create_accounts"`
	CanBulkImport            bool      `json:"can_bulk_import"`
	CanUpdateCredentials     bool      `json:"can_update_credentials"`
	CanReauthorizeOAuth      bool      `json:"can_reauthorize_oauth"`
	CanTestAccounts          bool      `json:"can_test_accounts"`
	CanPauseAccounts         bool      `json:"can_pause_accounts"`
	CanRequestRetire         bool      `json:"can_request_retire"`
	CanManageProxies         bool      `json:"can_manage_proxies"`
	CanManageGroups          bool      `json:"can_manage_groups"`
	CanManagePolicyTemplates bool      `json:"can_manage_policy_templates"`
	CanManageCCTemplates     bool      `json:"can_manage_cc_templates"`
	CanViewAccountStats      bool      `json:"can_view_account_stats"`
	CanScheduleAccountTests  bool      `json:"can_schedule_account_tests"`
	CanDuplicateAccounts     bool      `json:"can_duplicate_accounts"`
	CanRefreshOAuthTokens    bool      `json:"can_refresh_oauth_tokens"`
	CanRecoverAccountState   bool      `json:"can_recover_account_state"`
	CanResetAccountQuota     bool      `json:"can_reset_account_quota"`
	CanSetAccountPrivacy     bool      `json:"can_set_account_privacy"`
	CanCreateSparkShadows    bool      `json:"can_create_spark_shadows"`
	AllowedPlatforms         []string  `json:"allowed_platforms"`
	AllowedAccountTypes      []string  `json:"allowed_account_types"`
	MaxAccounts              int       `json:"max_accounts"`
	MaxProxies               int       `json:"max_proxies"`
	MaxGroups                int       `json:"max_groups"`
	MaxPolicyTemplates       int       `json:"max_policy_templates"`
	MaxCCTemplates           int       `json:"max_cc_templates"`
	MaxPendingAccounts       int       `json:"max_pending_accounts"`
	MaxConcurrencyPerAccount int       `json:"max_concurrency_per_account"`
	MaxPriority              int       `json:"max_priority"`
	MaxBulkImport            int       `json:"max_bulk_import"`
	RequireAccountApproval   bool      `json:"require_account_approval"`
	CreatedAt                time.Time `json:"created_at"`
	UpdatedAt                time.Time `json:"updated_at"`
}

type VendorUsage struct {
	TodayCost                    float64 `json:"today_cost"`
	Cost7d                       float64 `json:"cost_7d"`
	Cost30d                      float64 `json:"cost_30d"`
	TodayCostIncludingZeroOutput float64 `json:"today_cost_including_zero_output"`
	Cost7dIncludingZeroOutput    float64 `json:"cost_7d_including_zero_output"`
	Cost30dIncludingZeroOutput   float64 `json:"cost_30d_including_zero_output"`
}

type VendorUsageAccount struct {
	AccountID                      int64   `json:"account_id"`
	Name                           string  `json:"name"`
	Requests                       int64   `json:"requests"`
	Tokens                         int64   `json:"tokens"`
	Cost                           float64 `json:"cost"`
	CostIncludingZeroOutput        float64 `json:"cost_including_zero_output"`
	ActualCost                     float64 `json:"actual_cost"`
	ActualCostIncludingZeroOutput  float64 `json:"actual_cost_including_zero_output"`
	AccountCost                    float64 `json:"account_cost"`
	AccountCostIncludingZeroOutput float64 `json:"account_cost_including_zero_output"`
}

type VendorUsageAggregate struct {
	TotalCost                    float64 `json:"total_cost"`
	TotalCostIncludingZeroOutput float64 `json:"total_cost_including_zero_output"`
	AccountCount                 int64   `json:"account_count"`
}

type VendorUsageDay struct {
	Day                            string  `json:"day"`
	Requests                       int64   `json:"requests"`
	InputTokens                    int64   `json:"input_tokens"`
	OutputTokens                   int64   `json:"output_tokens"`
	CacheCreationTokens            int64   `json:"cache_creation_tokens"`
	CacheReadTokens                int64   `json:"cache_read_tokens"`
	Tokens                         int64   `json:"tokens"`
	Cost                           float64 `json:"cost"`
	CostIncludingZeroOutput        float64 `json:"cost_including_zero_output"`
	ActualCost                     float64 `json:"actual_cost"`
	ActualCostIncludingZeroOutput  float64 `json:"actual_cost_including_zero_output"`
	AccountCost                    float64 `json:"account_cost"`
	AccountCostIncludingZeroOutput float64 `json:"account_cost_including_zero_output"`
}

type VendorUsageDetails struct {
	Days     []*VendorUsageDay     `json:"days"`
	Accounts []*VendorUsageAccount `json:"accounts"`
}

type VendorUsageModel struct {
	Model                          string  `json:"model"`
	Requests                       int64   `json:"requests"`
	InputTokens                    int64   `json:"input_tokens"`
	OutputTokens                   int64   `json:"output_tokens"`
	CacheCreationTokens            int64   `json:"cache_creation_tokens"`
	CacheReadTokens                int64   `json:"cache_read_tokens"`
	TotalTokens                    int64   `json:"total_tokens"`
	Cost                           float64 `json:"cost"`
	ActualCost                     float64 `json:"actual_cost"`
	CostIncludingZeroOutput        float64 `json:"cost_including_zero_output"`
	ActualCostIncludingZeroOutput  float64 `json:"actual_cost_including_zero_output"`
	AccountCost                    float64 `json:"account_cost"`
	AccountCostIncludingZeroOutput float64 `json:"account_cost_including_zero_output"`
}

type VendorWithStats struct {
	Vendor
	AccountCount                  int64        `json:"account_count"`
	ProxyCount                    int64        `json:"proxy_count"`
	TodayUsage                    float64      `json:"today_usage"`
	Usage7d                       float64      `json:"usage_7d"`
	Usage30d                      float64      `json:"usage_30d"`
	TodayUsageIncludingZeroOutput float64      `json:"today_usage_including_zero_output"`
	Usage7dIncludingZeroOutput    float64      `json:"usage_7d_including_zero_output"`
	Usage30dIncludingZeroOutput   float64      `json:"usage_30d_including_zero_output"`
	Usage                         *VendorUsage `json:"usage,omitempty"`
}
