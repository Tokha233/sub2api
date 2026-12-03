// Field layouts and tags reconstructed from the deployed amd64 Go type metadata.
package admin

import (
	service "github.com/Wei-Shaw/sub2api/internal/service"
)

type HostMetricsHandler struct {
	svc *service.HostMetricsService
}

type accountWindowCostSnapshot struct {
	standard            float64
	includingZeroOutput float64
}

type createAlertChannelRequest struct {
	Name    string            `json:"name"    binding:"required"`
	Type    string            `json:"type"    binding:"required"`
	URL     string            `json:"url"     binding:"required"`
	Headers map[string]string `json:"headers"`
	Enabled *bool             `json:"enabled"`
}

type idListRequest struct {
	IDs []int64 `json:"ids" binding:"required"`
}

type listLogsRequest struct {
	RuleID *int64 `form:"rule_id"`
	Limit  int    `form:"limit"`
	Offset int    `form:"offset"`
}

type listQueueRequest struct {
	Status string `form:"status"`
	RuleID *int64 `form:"rule_id"`
	Limit  int    `form:"limit"`
	Offset int    `form:"offset"`
}

type optionalNullableInt64 struct {
	Set   bool
	Value *int64
}

type updateAlertChannelRequest struct {
	Name    *string           `json:"name"`
	Type    *string           `json:"type"`
	URL     *string           `json:"url"`
	Headers map[string]string `json:"headers"`
	Enabled *bool             `json:"enabled"`
}
