package handler

import (
	"context"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/gin-gonic/gin"
)

func (h *VendorPortalHandler) vendorUsageAccount(c *gin.Context, write bool) (context.Context, int64, bool) {
	id, ok := vendorAccountPathID(c)
	if !ok {
		return nil, 0, false
	}
	vendor, policy, ok := h.vendorAccountReadPolicy(c)
	if !ok {
		return nil, 0, false
	}
	if policy == nil || !policy.CanViewAccountStats {
		response.Forbidden(c, "This operation is not enabled for the vendor")
		return nil, 0, false
	}
	account, ctx, ok := h.vendorBoundAccount(c, vendor.ID, id)
	if !ok {
		return nil, 0, false
	}
	if write && account.ReviewStatus == "retired" {
		response.Error(c, 409, "Account state does not allow this operation")
		return nil, 0, false
	}
	return ctx, id, true
}

type vendorOpenCodeGoUsageAutoRefreshRequest struct {
	Enabled *bool `json:"enabled" binding:"required"`
}

func (h *VendorPortalHandler) GetVendorOpenCodeGoUsageState(c *gin.Context) {
	ctx, id, ok := h.vendorUsageAccount(c, false)
	if !ok {
		return
	}
	if h.openCodeUsage == nil {
		response.Error(c, 503, "OpenCode Go usage is unavailable")
		return
	}
	state, err := h.openCodeUsage.GetState(ctx, id)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, state)
}

func (h *VendorPortalHandler) SetVendorOpenCodeGoUsageAutoRefresh(c *gin.Context) {
	ctx, id, ok := h.vendorUsageAccount(c, true)
	if !ok {
		return
	}
	if h.openCodeUsage == nil {
		response.Error(c, 503, "OpenCode Go usage is unavailable")
		return
	}
	var req vendorOpenCodeGoUsageAutoRefreshRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	state, err := h.openCodeUsage.SetAutoRefresh(ctx, id, *req.Enabled)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, state)
}

type vendorOllamaCloudUsageAutoRefreshRequest struct {
	Enabled *bool `json:"enabled" binding:"required"`
}

type vendorOllamaCloudUsageSessionRequest struct {
	Session string `json:"session" binding:"required"`
}

func (h *VendorPortalHandler) GetVendorOllamaCloudUsageState(c *gin.Context) {
	ctx, id, ok := h.vendorUsageAccount(c, false)
	if !ok {
		return
	}
	if h.ollamaUsage == nil {
		response.Error(c, 503, "Ollama Cloud usage is unavailable")
		return
	}
	state, err := h.ollamaUsage.GetState(ctx, id)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, vendorOllamaCloudUsageState(state))
}

func (h *VendorPortalHandler) SaveVendorOllamaCloudUsageSession(c *gin.Context) {
	ctx, id, ok := h.vendorUsageAccount(c, true)
	if !ok {
		return
	}
	if h.ollamaUsage == nil {
		response.Error(c, 503, "Ollama Cloud usage is unavailable")
		return
	}
	var req vendorOllamaCloudUsageSessionRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	state, err := h.ollamaUsage.SaveSession(ctx, id, req.Session)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, vendorOllamaCloudUsageState(state))
}

func (h *VendorPortalHandler) DeleteVendorOllamaCloudUsageSession(c *gin.Context) {
	ctx, id, ok := h.vendorUsageAccount(c, true)
	if !ok {
		return
	}
	if h.ollamaUsage == nil {
		response.Error(c, 503, "Ollama Cloud usage is unavailable")
		return
	}
	state, err := h.ollamaUsage.DeleteSession(ctx, id)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, vendorOllamaCloudUsageState(state))
}

func (h *VendorPortalHandler) RefreshVendorOllamaCloudUsage(c *gin.Context) {
	ctx, id, ok := h.vendorUsageAccount(c, true)
	if !ok {
		return
	}
	if h.ollamaUsage == nil {
		response.Error(c, 503, "Ollama Cloud usage is unavailable")
		return
	}
	state, err := h.ollamaUsage.Refresh(ctx, id)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, vendorOllamaCloudUsageState(state))
}

func (h *VendorPortalHandler) RefreshVendorOpenCodeGoUsage(c *gin.Context) {
	ctx, id, ok := h.vendorUsageAccount(c, true)
	if !ok {
		return
	}
	if h.openCodeUsage == nil {
		response.Error(c, 503, "OpenCode Go usage is unavailable")
		return
	}
	state, err := h.openCodeUsage.Refresh(ctx, id)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, state)
}

func (h *VendorPortalHandler) SetVendorOllamaCloudUsageAutoRefresh(c *gin.Context) {
	ctx, id, ok := h.vendorUsageAccount(c, true)
	if !ok {
		return
	}
	if h.ollamaUsage == nil {
		response.Error(c, 503, "Ollama Cloud usage is unavailable")
		return
	}
	var req vendorOllamaCloudUsageAutoRefreshRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	state, err := h.ollamaUsage.SetAutoRefresh(ctx, id, *req.Enabled)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, vendorOllamaCloudUsageState(state))
}
