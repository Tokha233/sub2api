package admin

import (
	"strconv"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

type OnboardingHandler struct {
	reports service.OnboardingRepository
}

func NewOnboardingHandler(reports service.OnboardingRepository) *OnboardingHandler {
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

func (h *OnboardingHandler) DeleteQueueItems(c *gin.Context) {
	var req idListRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	if err := h.reports.DeleteQueueItems(c.Request.Context(), nil, req.IDs); err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"message": "Items deleted"})
}
func (h *OnboardingHandler) DeleteRule(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid rule ID")
		return
	}
	if err := h.reports.DeleteRule(c.Request.Context(), nil, id); err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"message": "Rule deleted"})
}
