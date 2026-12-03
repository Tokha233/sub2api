package handler

import (
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/gin-gonic/gin"
)

type vendorMixedChannelCheckRequest struct {
	Platform  string  `json:"platform" binding:"required"`
	GroupIDs  []int64 `json:"group_ids"`
	AccountID *int64  `json:"account_id"`
}

func (h *VendorPortalHandler) CheckVendorMixedChannel(c *gin.Context) {
	vendor, policy, ok := h.vendorAccountReadPolicy(c)
	if !ok {
		return
	}
	var request vendorMixedChannelCheckRequest
	if err := c.ShouldBindJSON(&request); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	var accountID int64
	if request.AccountID != nil {
		accountID = *request.AccountID
		if accountID <= 0 {
			response.BadRequest(c, "Invalid account ID")
			return
		}
		if _, _, ok := h.vendorBoundAccount(c, vendor.ID, accountID); !ok {
			return
		}
	} else if policy == nil || !policy.CanCreateAccounts {
		response.Forbidden(c, "Vendor account creation is disabled")
		return
	}
	risk, err := h.vendorService.CheckVendorMixedChannel(c.Request.Context(), vendor.ID, accountID, request.Platform, request.GroupIDs)
	if response.ErrorFrom(c, err) {
		return
	}
	if risk == nil {
		response.Success(c, gin.H{"has_risk": false})
		return
	}
	response.Success(c, gin.H{"has_risk": true, "error": "mixed_channel_warning", "message": risk.Error(),
		"details": gin.H{"group_id": risk.GroupID, "group_name": risk.GroupName, "current_platform": risk.CurrentPlatform, "other_platform": risk.OtherPlatform}})
}
