package handler

import (
	"net/http"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

type vendorCreateAccountRequest service.VendorAccountCreateInput

func (h *VendorPortalHandler) CreateManagedAccount(c *gin.Context) {
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	var req vendorCreateAccountRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	repo, ok := h.repo.(service.VendorInventoryCreator)
	if !ok {
		response.Error(c, 503, "Vendor self-service is unavailable")
		return
	}
	account, err := repo.CreateVendorInventoryAccount(c.Request.Context(), vendor.ID, (*service.VendorAccountCreateInput)(&req))
	if conflict, ok := service.AccountCreateConflictDetails(err); ok {
		if conflict.OverwriteAllowed {
			c.JSON(http.StatusConflict, conflict)
		} else {
			response.Error(c, http.StatusConflict, "Account already exists")
		}
		return
	}
	if response.ErrorFrom(c, err) {
		return
	}
	response.Created(c, account)
}
