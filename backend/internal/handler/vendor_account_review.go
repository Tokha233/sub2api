package handler

import (
	"database/sql"
	"errors"
	"net/http"
	"strconv"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func (h *VendorPortalHandler) ApproveVendorAccount(c *gin.Context) {
	h.reviewAdminVendorAccount(c, service.VendorApprove)
}
func (h *VendorPortalHandler) RejectVendorAccount(c *gin.Context) {
	h.reviewAdminVendorAccount(c, service.VendorReject)
}

func (h *VendorPortalHandler) reviewAdminVendorAccount(c *gin.Context, action service.VendorAccountAction) {
	vendorID, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || vendorID <= 0 {
		response.BadRequest(c, "Invalid vendor ID")
		return
	}
	accountID, err := strconv.ParseInt(c.Param("account_id"), 10, 64)
	if err != nil || accountID <= 0 {
		response.BadRequest(c, "Invalid account ID")
		return
	}
	h.changeVendorAccountState(c, vendorID, accountID, action)
}

func (h *VendorPortalHandler) PauseManagedAccount(c *gin.Context) {
	h.changeOwnAccountState(c, service.VendorPause)
}
func (h *VendorPortalHandler) ResumeManagedAccount(c *gin.Context) {
	h.changeOwnAccountState(c, service.VendorResume)
}
func (h *VendorPortalHandler) RetireManagedAccount(c *gin.Context) {
	h.changeOwnAccountState(c, service.VendorRetire)
}
func (h *VendorPortalHandler) SetManagedAccountSchedulable(c *gin.Context) {
	var req struct {
		Schedulable *bool `json:"schedulable"`
	}
	if err := c.ShouldBindJSON(&req); err != nil || req.Schedulable == nil {
		response.BadRequest(c, "schedulable is required")
		return
	}
	if *req.Schedulable {
		h.ResumeManagedAccount(c)
	} else {
		h.PauseManagedAccount(c)
	}
}

func (h *VendorPortalHandler) changeOwnAccountState(c *gin.Context, action service.VendorAccountAction) {
	id, ok := vendorAccountPathID(c)
	if !ok {
		return
	}
	vendor, policy, ok := h.vendorAccountReadPolicy(c)
	if !ok {
		return
	}
	if policy == nil || (action == service.VendorRetire && !policy.CanRequestRetire) || (action != service.VendorRetire && !policy.CanPauseAccounts) {
		response.Forbidden(c, "This operation is not enabled for the vendor")
		return
	}
	h.changeVendorAccountState(c, vendor.ID, id, action)
}

func (h *VendorPortalHandler) changeVendorAccountState(c *gin.Context, vendorID, accountID int64, action service.VendorAccountAction) {
	repo, ok := h.repo.(service.VendorAccountReviewRepository)
	if !ok {
		response.Error(c, 503, "Vendor self-service is unavailable")
		return
	}
	ctx := c.Request.Context()
	account, err := repo.ChangeVendorAccountState(ctx, vendorID, accountID, action)
	switch {
	case errors.Is(err, sql.ErrNoRows):
		response.NotFound(c, "Account not found")
	case errors.Is(err, service.ErrVendorAccountState):
		response.Error(c, http.StatusConflict, err.Error())
	case err != nil:
		response.ErrorFrom(c, err)
	default:
		if h.canReadAccountStats(c, vendorID) {
			h.addVendorUsage(ctx, account)
		}
		response.Success(c, account)
	}
}
