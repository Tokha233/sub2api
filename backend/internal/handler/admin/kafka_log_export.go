package admin

import (
	"errors"
	"net/http"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func (h *OpsHandler) GetKafkaLogExportConfig(c *gin.Context) {
	if h.opsService == nil {
		response.Error(c, http.StatusServiceUnavailable, "Ops service not available")
		return
	}
	cfg, err := h.opsService.GetKafkaLogExportConfig(c.Request.Context())
	if err != nil {
		response.InternalError(c, "Failed to get Kafka log export config")
		return
	}
	response.Success(c, cfg)
}

func (h *OpsHandler) UpdateKafkaLogExportConfig(c *gin.Context) {
	var input service.KafkaLogExportConfig
	if err := c.ShouldBindJSON(&input); err != nil {
		response.BadRequest(c, "Invalid request body")
		return
	}
	cfg, err := h.opsService.UpdateKafkaLogExportConfig(c.Request.Context(), input)
	if errors.Is(err, service.ErrKafkaConfigConflict) {
		response.Error(c, http.StatusConflict, err.Error())
		return
	}
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	response.Success(c, cfg)
}

func (h *OpsHandler) GetKafkaLogExportStatus(c *gin.Context) {
	status, err := h.opsService.KafkaLogExportStatus(c.Request.Context())
	if err != nil {
		response.InternalError(c, "Failed to get Kafka log export status")
		return
	}
	response.Success(c, status)
}

func (h *OpsHandler) TestKafkaLogExport(c *gin.Context) {
	response.Error(c, http.StatusServiceUnavailable, "Kafka delivery worker is not connected; no test event was queued")
}
