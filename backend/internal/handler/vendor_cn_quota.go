package handler

import (
	"context"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func vendorPolicyValueAllowed(allowed []string, value string) bool {
	value = strings.TrimSpace(value)
	for _, item := range allowed {
		if strings.EqualFold(strings.TrimSpace(item), value) {
			return true
		}
	}
	return false
}

func (h *VendorPortalHandler) vendorCNAccount(c *gin.Context) (context.Context, *service.Account, bool) {
	id, ok := vendorAccountPathID(c)
	if !ok {
		return nil, nil, false
	}
	ctx, account, ok := h.authorizedVendorAccount(c, id)
	if !ok {
		return nil, nil, false
	}
	if !account.IsCNProvider() {
		response.BadRequest(c, "account provider or type is not eligible for this operation")
		return nil, nil, false
	}
	return ctx, account, true
}

func (h *VendorPortalHandler) authorizedVendorAccount(c *gin.Context, id int64) (context.Context, *service.Account, bool) {
	vendor, policy, ok := h.vendorAccountReadPolicy(c)
	if !ok {
		return nil, nil, false
	}
	if policy == nil || !policy.CanTestAccounts {
		response.Forbidden(c, "This operation is not enabled for the vendor")
		return nil, nil, false
	}
	managed, ctx, ok := h.vendorBoundAccount(c, vendor.ID, id)
	if !ok {
		return nil, nil, false
	}
	if strings.EqualFold(strings.TrimSpace(managed.ReviewStatus), "retired") {
		response.Error(c, 409, "Account state does not allow this operation")
		return nil, nil, false
	}
	if !vendorPolicyValueAllowed(policy.AllowedPlatforms, managed.Platform) {
		response.Forbidden(c, "The selected platform is not allowed")
		return nil, nil, false
	}
	if !vendorPolicyValueAllowed(policy.AllowedAccountTypes, managed.Type) {
		response.Forbidden(c, "The selected account type is not allowed")
		return nil, nil, false
	}
	if h.adminGroups == nil {
		response.Error(c, 503, "Vendor account lookup is unavailable")
		return nil, nil, false
	}
	account, err := h.adminGroups.GetAccount(ctx, id)
	if err != nil {
		response.ErrorFrom(c, err)
		return nil, nil, false
	}
	if account == nil {
		response.NotFound(c, "Account not found")
		return nil, nil, false
	}
	return ctx, account, true
}

func (h *VendorPortalHandler) QueryVendorCNBalance(c *gin.Context) {
	ctx, account, ok := h.vendorCNAccount(c)
	if !ok {
		return
	}
	if h.cnBalance == nil {
		response.Error(c, 503, "Vendor provider balance service is unavailable")
		return
	}
	result, err := h.cnBalance.QueryBalanceForAccount(ctx, account)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, result)
}

func (h *VendorPortalHandler) QueryVendorCNQuota(c *gin.Context) {
	ctx, account, ok := h.vendorCNAccount(c)
	if !ok {
		return
	}
	if h.cnQuota == nil {
		response.Error(c, 503, "Vendor provider quota service is unavailable")
		return
	}
	result, err := h.cnQuota.QueryUsageForAccount(ctx, account)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, result)
}
