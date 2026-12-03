package handler

import (
	"database/sql"
	"errors"
	"strconv"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/gin-gonic/gin"
)

// These endpoints read the stored usage state for one account.
func (h *VendorPortalHandler) vendorUsageAccountID(c *gin.Context) (int64, bool) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id <= 0 {
		response.BadRequest(c, "Invalid account ID")
		return 0, false
	}
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return 0, false
	}
	ctx := c.Request.Context()
	policy, err := h.vendorService.GetVendorSelfServicePolicy(ctx, vendor.ID)
	if err != nil {
		response.ErrorFrom(c, err)
		return 0, false
	}
	if policy == nil || !policy.CanViewAccountStats {
		response.Forbidden(c, "This operation is not enabled for the vendor")
		return 0, false
	}
	catalog, ok := h.managedCatalog(c)
	if !ok {
		return 0, false
	}
	account, err := catalog.GetVendorManagedAccount(ctx, vendor.ID, id)
	if errors.Is(err, sql.ErrNoRows) || (err == nil && account == nil) {
		response.NotFound(c, "Account not found")
		return 0, false
	}
	if err != nil {
		response.ErrorFrom(c, err)
		return 0, false
	}
	return account.ID, true
}

func (h *VendorPortalHandler) GetVendorOpenCodeGoUsageState(c *gin.Context) {
	id, ok := h.vendorUsageAccountID(c)
	if !ok {
		return
	}
	if h.openCodeUsage == nil {
		response.Error(c, 503, "OpenCode Go usage is unavailable")
		return
	}
	state, err := h.openCodeUsage.GetState(c.Request.Context(), id)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, state)
}

func (h *VendorPortalHandler) GetVendorOllamaCloudUsageState(c *gin.Context) {
	id, ok := h.vendorUsageAccountID(c)
	if !ok {
		return
	}
	if h.ollamaUsage == nil {
		response.Error(c, 503, "Ollama Cloud usage is unavailable")
		return
	}
	state, err := h.ollamaUsage.GetState(c.Request.Context(), id)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, vendorOllamaCloudUsageState(state))
}
