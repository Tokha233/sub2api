package admin

import (
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func (h *AccountHandler) ListAccountVendors(c *gin.Context) {
	lister, ok := h.adminService.(service.AccountVendorLister)
	if !ok {
		response.InternalError(c, "Account vendor directory unavailable")
		return
	}
	items, err := lister.ListAccountVendors(c.Request.Context(), parseBoolQueryWithDefault(c.Query("include_inactive"), false))
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"items": items})
}
