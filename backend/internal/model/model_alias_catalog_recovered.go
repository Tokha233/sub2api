package model

import "time"

type ClaudeOpenAIModelMapping struct {
	ID                    int64     `json:"id"`
	DownstreamModelPrefix string    `json:"downstream_model_prefix"`
	UpstreamModel         string    `json:"upstream_model"`
	AccountType           string    `json:"account_type"`
	Effort                string    `json:"effort"`
	Enabled               bool      `json:"enabled"`
	CreatedAt             time.Time `json:"created_at"`
	UpdatedAt             time.Time `json:"updated_at"`
}
