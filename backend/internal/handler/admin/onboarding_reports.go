package admin

import (
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

type OnboardingHandler struct {
	reports service.OnboardingReportReader
}

func NewOnboardingHandler(reports service.OnboardingReportReader) *OnboardingHandler {
	return &OnboardingHandler{reports: reports}
}

func (h *OnboardingHandler) ListRules(c *gin.Context) {
	rules, err := h.reports.ListRules(c.Request.Context(), nil)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, rules)
}

func (h *OnboardingHandler) GetQueueStats(c *gin.Context) {
	result, err := h.reports.QueueStats(c.Request.Context(), nil)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, result)
}

func (h *OnboardingHandler) ListLogs(c *gin.Context) {
	var q service.OnboardingLogsQuery
	if err := c.ShouldBindQuery(&q); err != nil {
		response.BadRequest(c, "Invalid query parameters: "+err.Error())
		return
	}
	rows, total, err := h.reports.ListLogs(c.Request.Context(), nil, q)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"logs": rows, "total": total})
}

func (h *OnboardingHandler) GetWorkerStatus(c *gin.Context) {
	response.Success(c, gin.H{"enabled": h.reports.WorkerEnabled(c.Request.Context())})
}

func (h *OnboardingHandler) ListQueue(c *gin.Context) {

	var q service.QueueItemFilter
	if err := c.ShouldBindQuery(&q); err != nil {
		response.BadRequest(c, "Invalid query parameters: "+err.Error())
		return
	}
	rows, total, err := h.reports.ListQueue(c.Request.Context(), nil, q)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"items": rows, "total": total})
}
