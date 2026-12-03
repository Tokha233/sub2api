// Field layouts and tags reconstructed from the deployed amd64 Go type metadata.
package model

import (
	time "time"
)

type PolicyTemplate struct {
	ID             int64                  `json:"id"`
	Name           string                 `json:"name"`
	GroupIDs       []int64                `json:"group_ids"`
	Policy         PolicyTemplatePolicy   `json:"policy"`
	AccountOptions map[string]interface{} `json:"account_options"`
	Type           string                 `json:"type"`
	BaseRPM        *int                   `json:"base_rpm"`
	BaseTPM        *int64                 `json:"base_tpm"`
	Concurrency    *int                   `json:"concurrency"`
	MaxSessions    *int                   `json:"max_sessions"`
	IsDefault      bool                   `json:"is_default"`
	Description    *string                `json:"description"`
	CreatedAt      time.Time              `json:"created_at"`
	UpdatedAt      time.Time              `json:"updated_at"`
}

type PolicyTemplatePolicy struct {
	AccountType       string  `json:"account_type"`
	Weight            int     `json:"weight"`
	MaxRPM            int     `json:"max_rpm"`
	MaxTPM            int64   `json:"max_tpm"`
	MaxConcurrent     int     `json:"max_concurrent"`
	MaxSessions       int     `json:"max_sessions"`
	SessionTTLSeconds int     `json:"session_ttl_seconds"`
	CooldownSeconds   int     `json:"cooldown_seconds"`
	MaxRetries        int     `json:"max_retries"`
	MaxDailyReq       int64   `json:"max_daily_req"`
	MaxDailyTok       int64   `json:"max_daily_tok"`
	MaxDailyCost      float64 `json:"max_daily_cost"`
}
