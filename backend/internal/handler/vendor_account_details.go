package handler

import (
	"context"
	"database/sql"
	"errors"
	"strconv"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/pkg/timezone"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func vendorAccountPathID(c *gin.Context) (int64, bool) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id <= 0 {
		response.BadRequest(c, "Invalid account ID")
		return 0, false
	}
	return id, true
}

func (h *VendorPortalHandler) vendorAccountReadPolicy(c *gin.Context) (*model.Vendor, *model.VendorSelfServicePolicy, bool) {
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return nil, nil, false
	}
	policy, err := h.vendorService.GetVendorSelfServicePolicy(c.Request.Context(), vendor.ID)
	if err != nil {
		response.ErrorFrom(c, err)
		return nil, nil, false
	}
	return vendor, policy, true
}

// Check ownership at authorization and carry it through the downstream account lookup.
func (h *VendorPortalHandler) vendorBoundAccount(c *gin.Context, vendorID, id int64) (*model.VendorManagedAccount, context.Context, bool) {
	catalog, ok := h.managedCatalog(c)
	if !ok {
		return nil, nil, false
	}
	ctx := c.Request.Context()
	account, err := catalog.GetVendorManagedAccount(ctx, vendorID, id)
	if errors.Is(err, sql.ErrNoRows) || (err == nil && account == nil) {
		response.NotFound(c, "Account not found")
		return nil, nil, false
	}
	if err != nil {
		response.ErrorFrom(c, err)
		return nil, nil, false
	}
	return account, service.WithAccountMutationVendorID(ctx, vendorID), true
}

func (h *VendorPortalHandler) ClearManagedAccountError(c *gin.Context) {
	_, policy, ok := h.vendorAccountReadPolicy(c)
	if !ok {
		return
	}
	if policy == nil || !policy.CanRecoverAccountState {
		response.Forbidden(c, "This operation is not enabled for the vendor")
		return
	}
	// This deployment has no vendor clear-error provider wired in.
	response.Error(c, 503, "Vendor account recovery is unavailable")
}

func (h *VendorPortalHandler) GetVendorAccountModels(c *gin.Context) {
	id, ok := vendorAccountPathID(c)
	if !ok {
		return
	}
	vendor, policy, ok := h.vendorAccountReadPolicy(c)
	if !ok {
		return
	}
	if policy == nil || !(policy.CanTestAccounts || policy.CanScheduleAccountTests) {
		response.Forbidden(c, "This operation is not enabled for the vendor")
		return
	}
	_, ctx, ok := h.vendorBoundAccount(c, vendor.ID, id)
	if !ok {
		return
	}
	if h.accountModels == nil {
		response.Error(c, 503, "Vendor account models are unavailable")
		return
	}
	c.Request = c.Request.WithContext(ctx)
	h.accountModels.GetAvailableModels(c)
}

func (h *VendorPortalHandler) vendorAccountUsageContext(c *gin.Context) (context.Context, int64, bool) {
	vendor, policy, ok := h.vendorAccountReadPolicy(c)
	if !ok {
		return nil, 0, false
	}
	if policy == nil || !policy.CanViewAccountStats {
		response.Forbidden(c, "This operation is not enabled for the vendor")
		return nil, 0, false
	}
	id, ok := vendorAccountPathID(c)
	if !ok {
		return nil, 0, false
	}
	_, ctx, ok := h.vendorBoundAccount(c, vendor.ID, id)
	if !ok {
		return nil, 0, false
	}
	return ctx, id, true
}

func (h *VendorPortalHandler) GetManagedAccountTodayStats(c *gin.Context) {
	ctx, id, ok := h.vendorAccountUsageContext(c)
	if !ok {
		return
	}
	if h.accountUsage == nil {
		response.Error(c, 503, "Vendor account usage is unavailable")
		return
	}
	stats, err := h.accountUsage.GetTodayStats(ctx, id)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, stats)
}

func (h *VendorPortalHandler) GetManagedAccountUsage(c *gin.Context) {
	ctx, id, ok := h.vendorAccountUsageContext(c)
	if !ok {
		return
	}
	if h.accountUsage == nil {
		response.Error(c, 503, "Vendor account usage is unavailable")
		return
	}
	var usage *service.UsageInfo
	var err error
	if strings.EqualFold(strings.TrimSpace(c.DefaultQuery("source", "active")), "passive") {
		usage, err = h.accountUsage.GetPassiveUsage(ctx, id)
	} else {
		usage, err = h.accountUsage.GetUsage(ctx, id, c.Query("force") == "true")
	}
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, usage)
}

func (h *VendorPortalHandler) GetManagedAccountStats(c *gin.Context) {
	ctx, id, ok := h.vendorAccountUsageContext(c)
	if !ok {
		return
	}
	days, err := strconv.Atoi(strings.TrimSpace(c.Query("days")))
	if err != nil || days < 1 || days > 90 {
		days = 30
	}
	now := timezone.Now()
	start := timezone.StartOfDay(now.AddDate(0, 0, 1-days))
	end := timezone.StartOfDay(now.AddDate(0, 0, 1))
	if h.accountStats == nil {
		response.Error(c, 503, "Vendor account statistics are unavailable")
		return
	}
	stats, err := h.accountStats.GetAccountUsageStats(ctx, id, start, end)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, stats)
}
