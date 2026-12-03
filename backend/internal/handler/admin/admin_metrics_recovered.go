package admin

import (
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/gin-gonic/gin"
	"net/http"
)

func (h *OpsHandler) GetMetrics(c *gin.Context) {
	if h == nil || h.opsService == nil {
		response.Error(c, http.StatusServiceUnavailable, "Metrics service not available")
		return
	}
	metrics, err := h.opsService.GetAdminMetrics(c.Request.Context(), c.Query("window"))
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, metrics)
}
