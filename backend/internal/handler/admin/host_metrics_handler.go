package admin

import (
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func NewHostMetricsHandler(svc *service.HostMetricsService) *HostMetricsHandler {
	return &HostMetricsHandler{svc: svc}
}
func (h *HostMetricsHandler) GetMetrics(c *gin.Context) {
	if h == nil || h.svc == nil {
		response.InternalError(c, "Host metrics service not available")
		return
	}
	response.Success(c, h.svc.GetMetrics(c.Request.Context()))
}
