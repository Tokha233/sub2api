package admin

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/server/middleware"
	"github.com/gin-gonic/gin"
)

func codexAuditPageNumber(raw string) int {
	n, err := strconv.Atoi(strings.TrimSpace(raw))
	if err != nil {
		return 0
	}
	return n
}

func (h *OpsHandler) ListCodexWireEvents(c *gin.Context) {
	if h.opsService == nil {
		response.Error(c, http.StatusServiceUnavailable, "Ops service not available")
		return
	}
	if _, ok := middleware.GetAuthSubjectFromContext(c); !ok {
		response.Unauthorized(c, "Unauthorized")
		return
	}
	page := codexAuditPageNumber(c.Query("page"))
	size := codexAuditPageNumber(c.Query("page_size"))
	result, err := h.opsService.ListCodexWireEvents(c.Request.Context(), c.Query("family"), page, size)
	if !response.ErrorFrom(c, err) {
		response.Success(c, result)
	}
}

func (h *OpsHandler) ListCodexWireClassBundles(c *gin.Context) {
	if h.opsService == nil {
		response.Error(c, http.StatusServiceUnavailable, "Ops service not available")
		return
	}
	result, err := h.opsService.ListCodexClassBundles(c.Request.Context())
	if !response.ErrorFrom(c, err) {
		response.Success(c, result)
	}
}

func (h *OpsHandler) DeleteCodexWireVersionFirstSeen(c *gin.Context) {
	if h.opsService == nil {
		response.Error(c, http.StatusServiceUnavailable, "Ops service not available")
		return
	}
	err := h.opsService.DeleteCodexWireVersionFirstSeen(c.Request.Context(), c.Param("version"))
	if !response.ErrorFrom(c, err) {
		c.Status(http.StatusNoContent)
	}
}
