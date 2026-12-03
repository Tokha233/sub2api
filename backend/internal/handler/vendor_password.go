package handler

import (
	"errors"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

type vendorPasswordRequest struct {
	CurrentPassword string `json:"current_password" binding:"required"`
	NewPassword     string `json:"new_password" binding:"required,min=8"`
}

func (h *VendorPortalHandler) ChangePassword(c *gin.Context) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	var req vendorPasswordRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	ctx := c.Request.Context()
	if err := h.vendorService.ChangeOwnPassword(ctx, v.ID, req.CurrentPassword, req.NewPassword); err != nil {
		if errors.Is(err, service.ErrVendorCurrentPassword) {
			response.Forbidden(c, err.Error())
			return
		}
		response.ErrorFrom(c, err)
		return
	}
	if err := h.vendorService.RecordVendorAudit(ctx, v.ID, "vendor.password.change", "vendor", v.ID, map[string]any{}); err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"message": "Password changed"})
}
