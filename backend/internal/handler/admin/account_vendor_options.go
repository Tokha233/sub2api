package admin

import (
	"strconv"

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

func (h *AccountHandler) accountVendorManager(c *gin.Context) (service.AccountVendorManager, bool) {
	manager, ok := h.adminService.(service.AccountVendorManager)
	if !ok {
		response.InternalError(c, "Account vendor management unavailable")
	}
	return manager, ok
}

func (h *AccountHandler) CreateAccountVendor(c *gin.Context) {
	var req createAccountVendorRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	manager, ok := h.accountVendorManager(c)
	if !ok {
		return
	}
	v, err := manager.CreateAccountVendor(c.Request.Context(), req.Username, req.Email)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, v)
}

func accountVendorAccountID(c *gin.Context) (int64, bool) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id < 1 {
		response.BadRequest(c, "invalid account id")
		return 0, false
	}
	return id, true
}

func (h *AccountHandler) SetAccountVendor(c *gin.Context) {
	id, ok := accountVendorAccountID(c)
	if !ok {
		return
	}
	var req setAccountVendorRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	manager, ok := h.accountVendorManager(c)
	if !ok {
		return
	}
	if err := manager.SetAccountVendor(c.Request.Context(), id, req.VendorID); err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"account_id": id, "vendor_id": req.VendorID})
}

func (h *AccountHandler) ClearAccountVendor(c *gin.Context) {
	id, ok := accountVendorAccountID(c)
	if !ok {
		return
	}
	manager, ok := h.accountVendorManager(c)
	if !ok {
		return
	}
	if err := manager.ClearAccountVendor(c.Request.Context(), id); err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"account_id": id, "vendor_id": nil})
}
