// Field layouts and tags reconstructed from the deployed amd64 Go type metadata.
package service

import (
	model "github.com/Wei-Shaw/sub2api/internal/model"
	time "time"
)

type CreateOnboardingRuleRequest struct {
	Name              string  `json:"name"`
	Enabled           bool    `json:"enabled"`
	CheckIntervalSecs int     `json:"check_interval_secs"`
	TriggerType       string  `json:"trigger_type"`
	TriggerThreshold  float64 `json:"trigger_threshold"`
	TriggerOperator   string  `json:"trigger_operator"`
	ActionCount       int     `json:"action_count"`
	ActionProxyMode   string  `json:"action_proxy_mode"`
	ActionProxyID     *int64  `json:"action_proxy_id"`
	ActionTemplateID  *int64  `json:"action_template_id"`
	ActionGroupID     *int64  `json:"action_group_id"`
}

type CreatePolicyTemplateRequest struct {
	Name           string                     `json:"name"`
	Description    *string                    `json:"description"`
	GroupIDs       []int64                    `json:"group_ids"`
	Policy         model.PolicyTemplatePolicy `json:"policy"`
	AccountOptions map[string]interface{}     `json:"account_options"`
	IsDefault      bool                       `json:"is_default"`
	Type           string                     `json:"type"`
	BaseRPM        *int                       `json:"base_rpm"`
	BaseTPM        *int64                     `json:"base_tpm"`
	Concurrency    *int                       `json:"concurrency"`
	MaxSessions    *int                       `json:"max_sessions"`
}

type OnboardingRule struct {
	ID                int64     `json:"id"`
	Name              string    `json:"name"`
	Enabled           bool      `json:"enabled"`
	CheckIntervalSecs int       `json:"check_interval_secs"`
	TriggerType       string    `json:"trigger_type"`
	TriggerThreshold  float64   `json:"trigger_threshold"`
	TriggerOperator   string    `json:"trigger_operator"`
	ActionCount       int       `json:"action_count"`
	ActionProxyMode   string    `json:"action_proxy_mode"`
	ActionProxyID     *int64    `json:"action_proxy_id"`
	ActionTemplateID  *int64    `json:"action_template_id"`
	ActionGroupID     *int64    `json:"action_group_id"`
	CreatedAt         time.Time `json:"created_at"`
	UpdatedAt         time.Time `json:"updated_at"`
	VendorID          *int64    `json:"vendor_id,omitempty"`
}

type QueueItemFilter struct {
	Status string `form:"status"`
	RuleID *int64 `form:"rule_id"`
	Limit  int    `form:"limit"`
	Offset int    `form:"offset"`
}

type RPMBatchObservation struct {
	Counts          map[int64]int
	ObservedAt      time.Time
	WindowStartedAt time.Time
	WindowEndsAt    time.Time
}

type UpdateOnboardingRuleRequest struct {
	Name              *string  `json:"name"`
	Enabled           *bool    `json:"enabled"`
	CheckIntervalSecs *int     `json:"check_interval_secs"`
	TriggerType       *string  `json:"trigger_type"`
	TriggerThreshold  *float64 `json:"trigger_threshold"`
	TriggerOperator   *string  `json:"trigger_operator"`
	ActionCount       *int     `json:"action_count"`
	ActionProxyMode   *string  `json:"action_proxy_mode"`
	ActionProxyID     *int64   `json:"action_proxy_id"`
	ActionTemplateID  *int64   `json:"action_template_id"`
	ActionGroupID     *int64   `json:"action_group_id"`
}

type UpdatePolicyTemplateRequest struct {
	Name           *string                     `json:"name"`
	Description    *string                     `json:"description"`
	GroupIDs       *[]int64                    `json:"group_ids"`
	Policy         *model.PolicyTemplatePolicy `json:"policy"`
	AccountOptions *map[string]interface{}     `json:"account_options"`
	IsDefault      *bool                       `json:"is_default"`
	Type           *string                     `json:"type"`
	BaseRPM        *int                        `json:"base_rpm"`
	BaseTPM        *int64                      `json:"base_tpm"`
	Concurrency    *int                        `json:"concurrency"`
	MaxSessions    *int                        `json:"max_sessions"`
}

type VendorAccountPoolFilters struct {
	Query     string
	Platform  string
	Protocol  string
	Type      string
	Status    string
	GroupID   string
	Owner     string
	SortBy    string
	SortOrder string
}

type cpuStat struct {
	total uint64
	idle  uint64
}

type modelAvailabilityDiagnosisEntry struct {
	accounts    []Account
	revision    int64
	expiresAt   time.Time
	configBytes int
}

type topKV struct {
	key string
	raw string
}
