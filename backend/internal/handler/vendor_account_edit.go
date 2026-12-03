package handler

import (
	"database/sql"
	"errors"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

type vendorUpdateAccountRequest service.VendorAccountEditInput

func (h *VendorPortalHandler) UpdateManagedAccount(c *gin.Context) {
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	id, ok := vendorAccountPathID(c)
	if !ok {
		return
	}
	var input vendorUpdateAccountRequest
	if err := c.ShouldBindJSON(&input); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	editor, ok := h.repo.(service.VendorInventoryEditor)
	if !ok {
		response.Error(c, 503, "Vendor self-service is unavailable")
		return
	}
	account, err := editor.UpdateVendorInventoryAccount(c.Request.Context(), vendor.ID, id, (*service.VendorAccountEditInput)(&input))
	if errors.Is(err, sql.ErrNoRows) {
		response.NotFound(c, "Account not found")
		return
	}
	if response.ErrorFrom(c, err) {
		return
	}
	response.Success(c, account)
}
