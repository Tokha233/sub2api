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
	model.AccountPoolSummary
	PlatformOptions []string `json:"platform_options"`
	TypeOptions     []string `json:"type_options"`
	StatusOptions   []string `json:"status_options"`
	ProtocolOptions []string `json:"protocol_options"`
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
