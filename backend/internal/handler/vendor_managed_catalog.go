package handler

import (
	"context"
	"database/sql"
	"errors"
	"strconv"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func (h *VendorPortalHandler) managedCatalog(c *gin.Context) (service.VendorManagedCatalogRepository, bool) {
	reader, ok := h.repo.(service.VendorManagedCatalogRepository)
	if !ok {
		response.Error(c, 503, "Vendor self-service is unavailable")
	}
	return reader, ok
}
func (h *VendorPortalHandler) ListAdminVendorAccounts(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id <= 0 {
		response.BadRequest(c, "Invalid vendor ID")
		return
	}
	h.listVendorAccounts(c, id, false)
}
func (h *VendorPortalHandler) ListManagedAccounts(c *gin.Context) {
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	h.listVendorAccounts(c, vendor.ID, true)
}
func (h *VendorPortalHandler) listVendorAccounts(c *gin.Context, vendorID int64, vendorView bool) {
	reader, ok := h.managedCatalog(c)
	if !ok {
		return
	}
	accounts, err := reader.ListVendorManagedAccounts(c.Request.Context(), vendorID)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	if vendorView && h.canReadAccountStats(c, vendorID) {
		for _, account := range accounts {
			h.addVendorUsage(c.Request.Context(), account)
		}
	}
	response.Success(c, accounts)
}

func (h *VendorPortalHandler) canReadAccountStats(c *gin.Context, vendorID int64) bool {
	policy, err := h.vendorService.GetVendorSelfServicePolicy(c.Request.Context(), vendorID)
	return err == nil && policy != nil && policy.CanViewAccountStats
}

func (h *VendorPortalHandler) GetManagedAccount(c *gin.Context) {
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id <= 0 {
		response.BadRequest(c, "Invalid account ID")
		return
	}
	reader, ok := h.managedCatalog(c)
	if !ok {
		return
	}
	ctx := c.Request.Context()
	account, err := reader.GetVendorManagedAccount(ctx, vendor.ID, id)
	if errors.Is(err, sql.ErrNoRows) {
		response.NotFound(c, "Account not found")
		return
	}
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	if h.canReadAccountStats(c, vendor.ID) {
		h.addVendorUsage(ctx, account)
	}
	response.Success(c, account)
}
func (h *VendorPortalHandler) GetProxies(c *gin.Context) {
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	ctx := c.Request.Context()
	proxies, err := h.vendorService.GetVendorProxySummaries(ctx, vendor.ID)
	if err != nil {
		response.InternalError(c, "Failed to fetch proxies")
		return
	}
	if reader, ok := h.adminGroups.(interface {
		EnrichVendorProxySummaries(context.Context, []*model.VendorProxySummary)
	}); ok {
		reader.EnrichVendorProxySummaries(ctx, proxies)
	}
	response.Success(c, proxies)
}

func (h *VendorPortalHandler) ListManagedProxies(c *gin.Context) {
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	reader, ok := h.managedCatalog(c)
	if !ok {
		return
	}
	proxies, err := reader.ListVendorManagedProxies(c.Request.Context(), vendor.ID)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, proxies)
}
func (h *VendorPortalHandler) GetVendorWebSearchEmulationConfig(c *gin.Context) {
	if _, ok := h.requireActiveVendor(c); !ok {
		return
	}
	ctx := c.Request.Context()
	cfg, err := h.settings.GetWebSearchEmulationConfig(ctx)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	if cfg == nil {
		cfg = &service.WebSearchEmulationConfig{}
	}
	response.Success(c, service.SanitizeWebSearchConfig(ctx, cfg))
}

// Usage services read persisted snapshots. Listing accounts does not refresh
// usage at an upstream provider.
func (h *VendorPortalHandler) addVendorUsage(ctx context.Context, account *model.VendorManagedAccount) {
	if account == nil {
		return
	}
	public := &service.Account{Platform: account.Platform, Type: account.Type, Credentials: account.CredentialSettings}
	if service.IsOpenCodeGoUsageAccount(public) {
		state, err := h.openCodeUsage.GetState(ctx, account.ID)
		if err == nil && state != nil && state.Eligible {
			out := &model.VendorOpenCodeGoUsageState{AccountID: state.AccountID, Eligible: state.Eligible, AutoRefreshEnabled: state.AutoRefreshEnabled}
			if snap := state.Snapshot; snap != nil {
				dest := &model.VendorOpenCodeGoUsageSnapshot{Status: snap.Status, FetchedAt: snap.FetchedAt, LastAttemptAt: snap.LastAttemptAt, NextRefreshAt: snap.NextRefreshAt, FailureCount: snap.FailureCount, HTTPStatus: snap.HTTPStatus, LastError: snap.LastError}
				if d := snap.Data; d != nil {
					dest.Data = &model.VendorOpenCodeGoUsageData{Rolling: model.VendorOpenCodeGoUsageWindow(d.Rolling), Weekly: model.VendorOpenCodeGoUsageWindow(d.Weekly), Monthly: model.VendorOpenCodeGoUsageWindow(d.Monthly)}
				}
				out.Snapshot = dest
			}
			account.OpenCodeGoUsage = out
		}
	}
	if service.IsOllamaCloudUsageAccount(public) {
		state, err := h.ollamaUsage.GetState(ctx, account.ID)
		if err == nil && state != nil && state.Eligible {
			account.OllamaCloudUsage = vendorOllamaCloudUsageState(state)
		}
	}
}

func vendorOllamaCloudUsageState(state *service.OllamaCloudUsageState) *model.VendorOllamaCloudUsageState {
	if state == nil {
		return nil
	}
	out := &model.VendorOllamaCloudUsageState{AccountID: state.AccountID, Eligible: state.Eligible, Configured: state.Configured, AutoRefreshEnabled: state.AutoRefreshEnabled, EncryptionKeyConfigured: state.EncryptionKeyConfigured}
	if snap := state.Snapshot; snap != nil {
		dest := &model.VendorOllamaCloudUsageSnapshot{Status: snap.Status, FetchedAt: snap.FetchedAt, LastAttemptAt: snap.LastAttemptAt, NextRefreshAt: snap.NextRefreshAt, FailureCount: snap.FailureCount, HTTPStatus: snap.HTTPStatus, LastError: snap.LastError}
		if d := snap.Data; d != nil {
			data := &model.VendorOllamaCloudUsageData{Plan: d.Plan, Balance: d.Balance, FiveHour: (*model.VendorOllamaCloudUsageWindow)(d.FiveHour), SevenDay: (*model.VendorOllamaCloudUsageWindow)(d.SevenDay)}
			for _, entry := range d.Models {
				data.Models = append(data.Models, model.VendorOllamaCloudUsageModel{Model: entry.Model, Window: string(entry.Window), Requests: entry.Requests})
			}
			dest.Data = data
		}
		out.Snapshot = dest
	}
	return out
}
