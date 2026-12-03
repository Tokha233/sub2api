// Field layouts and tags reconstructed from the deployed amd64 Go type metadata.
package service

import (
	model "github.com/Wei-Shaw/sub2api/internal/model"
	sync "sync"
	time "time"
)

type AccountLifecycleCostMode string

type AccountHealthRecoveryPage struct {
	Accounts    []Account
	NextAfterID int64
	HasMore     bool
}

type AccountHealthState struct {
	State                   string    `json:"state,omitempty"`
	FailureScope            string    `json:"failure_scope,omitempty"`
	FailureReason           string    `json:"failure_reason,omitempty"`
	FailureSource           string    `json:"failure_source,omitempty"`
	FailureFingerprint      string    `json:"failure_fingerprint,omitempty"`
	FailureScore            int       `json:"failure_score,omitempty"`
	ConsecutiveFailures     int       `json:"consecutive_failures,omitempty"`
	FirstFailureAt          time.Time `json:"first_failure_at,omitempty"`
	LastFailureAt           time.Time `json:"last_failure_at,omitempty"`
	LastSuccessAt           time.Time `json:"last_success_at,omitempty"`
	NextProbeAt             time.Time `json:"next_probe_at,omitempty"`
	RecoveryAttempts        int       `json:"recovery_attempts,omitempty"`
	SuccessfulProbes        int       `json:"successful_probes,omitempty"`
	RecoveryWindowStartedAt time.Time `json:"recovery_window_started_at,omitempty"`
	RecoveryProbes          int       `json:"recovery_probes,omitempty"`
	LastProbeKind           string    `json:"last_probe_kind,omitempty"`
	ManualLock              bool      `json:"manual_lock,omitempty"`
	CredentialsVersion      string    `json:"credentials_version,omitempty"`
	EgressIdentity          string    `json:"egress_identity,omitempty"`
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
	Label        string   `json:"label"`
	AccountCount int      `json:"account_count"`
	Ratio        float64  `json:"ratio"`
	TotalCost    float64  `json:"total_cost"`
	CostRatio    *float64 `json:"cost_ratio"`
}

type AccountLifecycleFilters struct {
	Platform string
	Type     string
	Status   string
	Search   string
	VendorID int64
	GroupID  int64
	MinCost  *float64
	MaxCost  *float64
	CostMode AccountLifecycleCostMode
}

type AccountLifecycleGroupRef struct {
	ID   int64
	Name string
}

type AccountLifecycleGroupStat struct {
	GroupID            int64   `json:"group_id"`
	GroupName          string  `json:"group_name"`
	TotalCreated       int     `json:"total_created"`
	TotalBanned        int     `json:"total_banned"`
	AvgRecoveryHours   float64 `json:"avg_recovery_hours"`
	RecoverySampleSize int     `json:"recovery_sample_size"`
	RecoveredCount     int     `json:"recovered_count"`
	FirstRLSampleSize  int     `json:"first_rl_sample_size"`
}

type AccountLifecycleStats struct {
	StartAt                      time.Time                      `json:"start_at"`
	EndAt                        time.Time                      `json:"end_at"`
	TotalCreated                 int                            `json:"total_created"`
	TotalBanned                  int                            `json:"total_banned"`
	AvgSurvivalHours             float64                        `json:"avg_survival_hours"`
	SurvivalSampleSize           int                            `json:"survival_sample_size"`
	AvgFirstRLHours              float64                        `json:"avg_first_rl_hours"`
	FirstRLSampleSize            int                            `json:"first_rl_sample_size"`
	AvgRecoveryHours             float64                        `json:"avg_recovery_hours"`
	RecoverySampleSize           int                            `json:"recovery_sample_size"`
	RecoveryRate                 float64                        `json:"recovery_rate"`
	RecoveredCount               int                            `json:"recovered_count"`
	ByGroup                      []AccountLifecycleGroupStat    `json:"by_group"`
	CostMode                     AccountLifecycleCostMode       `json:"cost_mode"`
	TotalCost                    float64                        `json:"total_cost"`
	TotalCostIncludingZeroOutput float64                        `json:"total_cost_including_zero_output"`
	AverageCostPerAccount        float64                        `json:"average_cost_per_account"`
	AvgLifespanHours             float64                        `json:"avg_lifespan_hours"`
	LifespanSampleSize           int                            `json:"lifespan_sample_size"`
	CostDistribution             []AccountLifecycleCostBand     `json:"cost_distribution"`
	SurvivalDistribution         []AccountLifecycleSurvivalBand `json:"survival_distribution"`
	ByVendor                     []AccountLifecycleVendorStat   `json:"by_vendor"`
}

type AccountLifecycleSummary struct {
	Total             int     `json:"total"`
	Healthy           int     `json:"healthy"`
	Probation         int     `json:"probation"`
	Suspect           int     `json:"suspect"`
	RecoveryPending   int     `json:"recovery_pending"`
	HardFailed        int     `json:"hard_failed"`
	AuthFailed        int     `json:"auth_failed"`
	CreditExhausted   int     `json:"credit_exhausted"`
	ManualDisabled    int     `json:"manual_disabled"`
	FailureObserved   int     `json:"failure_observed"`
	RecoveryAttempts  int     `json:"recovery_attempts"`
	AverageAgeHours   float64 `json:"average_age_hours"`
	AverageFailureAge float64 `json:"average_failure_age_hours"`
}

type AccountLifecycleSurvivalBand struct {
	Label        string  `json:"label"`
	AccountCount int     `json:"account_count"`
	Ratio        float64 `json:"ratio"`
}

type AccountLifecycleVendorStat struct {
	VendorID                     *int64   `json:"vendor_id"`
	VendorName                   string   `json:"vendor_name"`
	TotalCreated                 int      `json:"total_created"`
	TotalBanned                  int      `json:"total_banned"`
	TotalCost                    float64  `json:"total_cost"`
	TotalCostIncludingZeroOutput float64  `json:"total_cost_including_zero_output"`
	CostRatio                    *float64 `json:"cost_ratio"`
	AccountRatio                 float64  `json:"account_ratio"`
	AvgLifespanHours             float64  `json:"avg_lifespan_hours"`
	LifespanSampleSize           int      `json:"lifespan_sample_size"`
}

type AccountListFilters struct {
	Platform                   string
	Protocol                   string
	Type                       string
	Status                     string
	Query                      string
	GroupID                    int64
	PrivacyMode                string
	OwnerVendorID              *int64
	OwnerAdminID               *int64
	RecoveryWithinMinutes      int
	FableRecoveryWithinMinutes int
	SortBy                     string
	SortOrder                  string
}

type AccountListMetadata struct {
	VendorID          *int64   `json:"vendor_id"`
	VendorUsername    string   `json:"vendor_username,omitempty"`
	CreatedByUsername string   `json:"created_by_username,omitempty"`
	OwnerKnown        bool     `json:"owner_known"`
	Requests24h       int64    `json:"req_24h"`
	SuccessRate24h    *float64 `json:"success_rate_24h"`
	Limited24h        int64    `json:"limited_24h"`
	PersistedRPM      int      `json:"-"`
}

type AccountTotalCosts struct {
	Cost                            float64 `json:"cost"`
	StandardCost                    float64 `json:"standard_cost"`
	CostIncludingZeroOutput         float64 `json:"cost_including_zero_output"`
	StandardCostIncludingZeroOutput float64 `json:"standard_cost_including_zero_output"`
}

type AccountVendorOption struct {
	ID       int64  `json:"id"`
	Username string `json:"username"`
	Email    string `json:"email"`
	Status   string `json:"status"`
}

type AdminMetricsErrorRate struct {
	Total        int64                     `json:"total"`
	OK           int64                     `json:"ok"`
	Gateway      int64                     `json:"gw"`
	Upstream     int64                     `json:"up"`
	GatewayRate  float64                   `json:"gwRate"`
	UpstreamRate float64                   `json:"upRate"`
	ByReason     []AdminMetricsErrorReason `json:"byReason"`
}

type AdminMetricsErrorReason struct {
	Reason string `json:"reason"`
	Source string `json:"source,omitempty"`
	N      int64  `json:"n"`
}

type AdminMetricsLatency struct {
	P50     *int                          `json:"p50"`
	P95     *int                          `json:"p95"`
	N       int64                         `json:"n"`
	Note    *string                       `json:"note"`
	ByModel []AdminMetricsModelPercentile `json:"byModel"`
}

type AdminMetricsModelPercentile struct {
	Model string `json:"model"`
	P50   *int   `json:"p50"`
	P95   *int   `json:"p95"`
	N     int64  `json:"n"`
}

type AdminMetricsResponse struct {
	Window     string                `json:"window"`
	Since      time.Time             `json:"since"`
	Until      time.Time             `json:"until"`
	ErrorRate  AdminMetricsErrorRate `json:"errorRate"`
	Latency    AdminMetricsLatency   `json:"latency"`
	FirstToken AdminMetricsLatency   `json:"firstToken"`
	Volume     AdminMetricsVolume    `json:"volume"`
}

type AdminMetricsSnapshot struct {
	ErrorRate  AdminMetricsErrorRate
	Latency    AdminMetricsLatency
	FirstToken AdminMetricsLatency
	Volume     AdminMetricsVolume
}

type AdminMetricsVolume struct {
	ByModel   []AdminMetricsVolumeItem `json:"byModel"`
	ByAccount []AdminMetricsVolumeItem `json:"byAccount"`
}

type AdminMetricsVolumeItem struct {
	Label string `json:"label"`
	N     int64  `json:"n"`
}

type CodexTLSHostMetricsSnapshot struct {
	Resolved                int64 `json:"resolved"`
	NoMachine               int64 `json:"no_machine"`
	UnknownOS               int64 `json:"unknown_os"`
	WindowsHole             int64 `json:"windows_hole"`
	SourceError             int64 `json:"source_error"`
	WindowsExcluded         int64 `json:"windows_excluded"`
	AwaitingMachineIdentity int64 `json:"awaiting_machine_identity"`
	MachineGateOverridden   int64 `json:"machine_gate_overridden"`
	GateBlind               int64 `json:"gate_blind"`
}

type CreateVendorRequest struct {
	Username          string  `json:"username"`
	Email             string  `json:"email"`
	Password          string  `json:"password"`
	Status            string  `json:"status"`
	PolicyTemplateIDs []int64 `json:"policy_template_ids"`
	CCTemplateIDs     []int64 `json:"cc_template_ids"`
	GroupIDs          []int64 `json:"group_ids"`
}

type GroupModelCapacity struct {
	GroupID             int64            `json:"group_id"`
	GroupName           string           `json:"group_name"`
	Platform            string           `json:"platform"`
	Model               string           `json:"model"`
	TotalAccounts       int64            `json:"total_accounts"`
	SchedulableAccounts int64            `json:"schedulable_accounts"`
	SingleAccountRisk   bool             `json:"single_account_risk"`
	ZeroCapacity        bool             `json:"zero_capacity"`
	BlockedReasonCounts map[string]int64 `json:"blocked_reason_counts"`
}

type HostMetricsService struct {
	mu                  sync.Mutex
	cached              *model.HostMetrics
	cachedAt            time.Time
	cacheTTL            time.Duration
	procRoot            string
	hostProc            bool
	hostnamePath        string
	osReleasePath       string
	diskPaths           map[string]string
	diskPathsConfigured bool
	diskConfigInvalid   bool
	networkInterfaces   map[string]bool
	lastNetIn           uint64
	lastNetOut          uint64
	lastNetTime         time.Time
}

type LogFilter struct {
	RuleID *int64
	Limit  int
	Offset int
}

type OnboardingLog struct {
	ID               int64     `json:"id"`
	RuleID           *int64    `json:"rule_id"`
	QueueItemID      *int64    `json:"queue_item_id"`
	SessionKeyPrefix *string   `json:"session_key_prefix"`
	Status           string    `json:"status"`
	Detail           *string   `json:"detail"`
	AccountID        *int64    `json:"account_id"`
	CreatedAt        time.Time `json:"created_at"`
	VendorID         *int64    `json:"vendor_id,omitempty"`
}

type OnboardingQueueStats struct {
	Pending    int64 `json:"pending"`
	Processing int64 `json:"processing"`
	Failed     int64 `json:"failed"`
	Imported   int64 `json:"imported"`
	Duplicate  int64 `json:"duplicate"`
	Invalid    int64 `json:"invalid"`
	Total      int64 `json:"total"`
}

type OpsHTTPPayload struct {
	Headers          map[string][]string `json:"headers,omitempty"`
	Body             string              `json:"body,omitempty"`
	HeadersTruncated bool                `json:"headers_truncated,omitempty"`
	BodyTruncated    bool                `json:"body_truncated,omitempty"`
	BinaryOmitted    bool                `json:"binary_omitted,omitempty"`
}

type OpsRequestPayloadWriterStats struct {
	Queued             int    `json:"queued"`
	QueuedBytes        int64  `json:"queued_bytes"`
	InFlight           int    `json:"in_flight"`
	Retained           int    `json:"retained"`
	RetainedBytes      int64  `json:"retained_bytes"`
	QueueCapacity      int    `json:"queue_capacity"`
	QueueBytesCapacity int64  `json:"queue_bytes_capacity"`
	Workers            int    `json:"workers"`
	Stopping           bool   `json:"stopping"`
	EnqueuedTotal      uint64 `json:"enqueued_total"`
	DroppedTotal       uint64 `json:"dropped_total"`
	WrittenTotal       uint64 `json:"written_total"`
	WriteFailureTotal  uint64 `json:"write_failure_total"`
}

type PricingSnapshot struct {
	Version           int                  `json:"version"`
	Source            string               `json:"source"`
	Model             string               `json:"model"`
	CapturedAt        time.Time            `json:"captured_at"`
	Standard          PricingSnapshotRates `json:"standard"`
	Effective         PricingSnapshotRates `json:"effective"`
	InputPrice        *float64             `json:"-"`
	OutputPrice       *float64             `json:"-"`
	CacheWrite5mPrice *float64             `json:"-"`
	CacheWrite1hPrice *float64             `json:"-"`
	CacheReadPrice    *float64             `json:"-"`
}

type PricingSnapshotRates struct {
	Input        *float64 `json:"input,omitempty"`
	Output       *float64 `json:"output,omitempty"`
	CacheWrite5m *float64 `json:"cache_write_5m,omitempty"`
	CacheWrite1h *float64 `json:"cache_write_1h,omitempty"`
	CacheRead    *float64 `json:"cache_read,omitempty"`
	ImageInput   *float64 `json:"image_input,omitempty"`
	ImageOutput  *float64 `json:"image_output,omitempty"`
}

type UpdateVendorRequest struct {
	Username          *string  `json:"username"`
	Email             *string  `json:"email"`
	Status            *string  `json:"status"`
	PolicyTemplateIDs []int64  `json:"policy_template_ids"`
	CCTemplateIDs     []int64  `json:"cc_template_ids"`
	GroupIDs          []int64  `json:"group_ids"`
	ProxyIDs          *[]int64 `json:"proxy_ids"`
}

type VendorConsumerBinding struct {
	VendorID         int64     `json:"vendor_id"`
	UserID           int64     `json:"user_id"`
	UserTokenVersion int64     `json:"-"`
	CreatedAt        time.Time `json:"created_at"`
	UpdatedAt        time.Time `json:"updated_at"`
}

type groupAnalyticsAccumulator struct {
	stat          AccountLifecycleGroupStat
	recoveryTotal float64
}
