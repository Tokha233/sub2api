// Reconstructed from the deployed linux/amd64 Go type descriptors.
package model

import (
	"time"
)

type AlertDeliveryLog struct {
	ID           int64     "json:\"id\""
	RuleID       *int64    "json:\"rule_id\""
	ChannelID    int64     "json:\"channel_id\""
	PayloadJSON  string    "json:\"payload\""
	Status       string    "json:\"status\""
	HTTPStatus   *int      "json:\"http_status\""
	ResponseBody *string   "json:\"response_body\""
	ElapsedMS    *int      "json:\"elapsed_ms\""
	ErrorMsg     *string   "json:\"error_msg\""
	CreatedAt    time.Time "json:\"created_at\""
}

type AlertDeliveryLogFilter struct {
	ChannelID *int64
	RuleID    *int64
	Limit     int
	Offset    int
}

type AlertRule struct {
	ID           int64     "json:\"id\""
	Name         string    "json:\"name\""
	Type         string    "json:\"type\""
	Threshold    float64   "json:\"threshold\""
	WindowSecs   int       "json:\"window_secs\""
	CooldownSecs int       "json:\"cooldown_secs\""
	ChannelIDs   []int64   "json:\"channel_ids\""
	Enabled      bool      "json:\"enabled\""
	CreatedAt    time.Time "json:\"created_at\""
	UpdatedAt    time.Time "json:\"updated_at\""
}

type VendorAuditLog struct {
	ID           int64                  "json:\"id\""
	VendorID     int64                  "json:\"vendor_id\""
	Action       string                 "json:\"action\""
	ResourceType string                 "json:\"resource_type\""
	ResourceID   *int64                 "json:\"resource_id,omitempty\""
	Metadata     map[string]interface{} "json:\"metadata\""
	CreatedAt    time.Time              "json:\"created_at\""
}

type VendorOllamaCloudUsageData struct {
	Plan     string                        "json:\"plan,omitempty\""
	FiveHour *VendorOllamaCloudUsageWindow "json:\"five_hour,omitempty\""
	SevenDay *VendorOllamaCloudUsageWindow "json:\"seven_day,omitempty\""
	Balance  string                        "json:\"balance,omitempty\""
	Models   []VendorOllamaCloudUsageModel "json:\"models,omitempty\""
}

type VendorOllamaCloudUsageModel struct {
	Model    string "json:\"model\""
	Window   string "json:\"window\""
	Requests int64  "json:\"requests\""
}

type VendorOllamaCloudUsageSnapshot struct {
	Status        string                      "json:\"status\""
	Data          *VendorOllamaCloudUsageData "json:\"data,omitempty\""
	FetchedAt     *time.Time                  "json:\"fetched_at,omitempty\""
	LastAttemptAt time.Time                   "json:\"last_attempt_at\""
	NextRefreshAt time.Time                   "json:\"next_refresh_at\""
	FailureCount  int                         "json:\"failure_count,omitempty\""
	HTTPStatus    int                         "json:\"http_status,omitempty\""
	LastError     string                      "json:\"last_error,omitempty\""
}

type VendorOllamaCloudUsageState struct {
	AccountID               int64                           "json:\"account_id\""
	Eligible                bool                            "json:\"eligible\""
	Configured              bool                            "json:\"configured\""
	AutoRefreshEnabled      bool                            "json:\"auto_refresh_enabled\""
	EncryptionKeyConfigured bool                            "json:\"encryption_key_configured\""
	Snapshot                *VendorOllamaCloudUsageSnapshot "json:\"snapshot,omitempty\""
}

type VendorOllamaCloudUsageWindow struct {
	UsedPercent float64    "json:\"used_percent\""
	ResetAt     *time.Time "json:\"reset_at,omitempty\""
	ResetText   string     "json:\"reset_text,omitempty\""
}

type VendorOpenCodeGoUsageData struct {
	Rolling VendorOpenCodeGoUsageWindow "json:\"rolling\""
	Weekly  VendorOpenCodeGoUsageWindow "json:\"weekly\""
	Monthly VendorOpenCodeGoUsageWindow "json:\"monthly\""
}

type VendorOpenCodeGoUsageSnapshot struct {
	Status        string                     "json:\"status\""
	Data          *VendorOpenCodeGoUsageData "json:\"data,omitempty\""
	FetchedAt     *time.Time                 "json:\"fetched_at,omitempty\""
	LastAttemptAt time.Time                  "json:\"last_attempt_at\""
	NextRefreshAt time.Time                  "json:\"next_refresh_at\""
	FailureCount  int                        "json:\"failure_count,omitempty\""
	HTTPStatus    int                        "json:\"http_status,omitempty\""
	LastError     string                     "json:\"last_error,omitempty\""
}

type VendorOpenCodeGoUsageState struct {
	AccountID          int64                          "json:\"account_id\""
	Eligible           bool                           "json:\"eligible\""
	AutoRefreshEnabled bool                           "json:\"auto_refresh_enabled\""
	Snapshot           *VendorOpenCodeGoUsageSnapshot "json:\"snapshot,omitempty\""
}

type VendorOpenCodeGoUsageWindow struct {
	Status   string    "json:\"status\""
	Percent  float64   "json:\"percent\""
	ResetsAt time.Time "json:\"resets_at\""
}

type VendorUsage struct {
	TodayCost                    float64 "json:\"today_cost\""
	Cost7d                       float64 "json:\"cost_7d\""
	Cost30d                      float64 "json:\"cost_30d\""
	TodayCostIncludingZeroOutput float64 "json:\"today_cost_including_zero_output\""
	Cost7dIncludingZeroOutput    float64 "json:\"cost_7d_including_zero_output\""
	Cost30dIncludingZeroOutput   float64 "json:\"cost_30d_including_zero_output\""
}

type VendorUsageAccount struct {
	AccountID                      int64   "json:\"account_id\""
	Name                           string  "json:\"name\""
	Requests                       int64   "json:\"requests\""
	Tokens                         int64   "json:\"tokens\""
	Cost                           float64 "json:\"cost\""
	CostIncludingZeroOutput        float64 "json:\"cost_including_zero_output\""
	ActualCost                     float64 "json:\"actual_cost\""
	ActualCostIncludingZeroOutput  float64 "json:\"actual_cost_including_zero_output\""
	AccountCost                    float64 "json:\"account_cost\""
	AccountCostIncludingZeroOutput float64 "json:\"account_cost_including_zero_output\""
}

type VendorUsageAggregate struct {
	TotalCost                    float64 "json:\"total_cost\""
	TotalCostIncludingZeroOutput float64 "json:\"total_cost_including_zero_output\""
	AccountCount                 int64   "json:\"account_count\""
}

type VendorUsageDay struct {
	Day                            string  "json:\"day\""
	Requests                       int64   "json:\"requests\""
	InputTokens                    int64   "json:\"input_tokens\""
	OutputTokens                   int64   "json:\"output_tokens\""
	CacheCreationTokens            int64   "json:\"cache_creation_tokens\""
	CacheReadTokens                int64   "json:\"cache_read_tokens\""
	Tokens                         int64   "json:\"tokens\""
	Cost                           float64 "json:\"cost\""
	CostIncludingZeroOutput        float64 "json:\"cost_including_zero_output\""
	ActualCost                     float64 "json:\"actual_cost\""
	ActualCostIncludingZeroOutput  float64 "json:\"actual_cost_including_zero_output\""
	AccountCost                    float64 "json:\"account_cost\""
	AccountCostIncludingZeroOutput float64 "json:\"account_cost_including_zero_output\""
}

type VendorUsageDetails struct {
	Days     []*VendorUsageDay     "json:\"days\""
	Accounts []*VendorUsageAccount "json:\"accounts\""
}

type VendorUsageModel struct {
	Model                          string  "json:\"model\""
	Requests                       int64   "json:\"requests\""
	InputTokens                    int64   "json:\"input_tokens\""
	OutputTokens                   int64   "json:\"output_tokens\""
	CacheCreationTokens            int64   "json:\"cache_creation_tokens\""
	CacheReadTokens                int64   "json:\"cache_read_tokens\""
	TotalTokens                    int64   "json:\"total_tokens\""
	Cost                           float64 "json:\"cost\""
	ActualCost                     float64 "json:\"actual_cost\""
	CostIncludingZeroOutput        float64 "json:\"cost_including_zero_output\""
	ActualCostIncludingZeroOutput  float64 "json:\"actual_cost_including_zero_output\""
	AccountCost                    float64 "json:\"account_cost\""
	AccountCostIncludingZeroOutput float64 "json:\"account_cost_including_zero_output\""
}
