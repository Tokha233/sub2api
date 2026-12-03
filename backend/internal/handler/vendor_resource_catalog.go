package handler

import (
	"context"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/gin-gonic/gin"
)

func (h *VendorPortalHandler) GetAccounts(c *gin.Context) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	ctx := c.Request.Context()
	accounts, err := h.vendorService.GetVendorAccountSummaries(ctx, v.ID)
	if err != nil {
		response.InternalError(c, "Failed to fetch accounts")
		return
	}
	h.enrichVendorAccountRuntime(ctx, accounts)
	response.Success(c, accounts)
}

func (h *VendorPortalHandler) enrichVendorAccountRuntime(ctx context.Context, accounts []*model.VendorAccountSummary) {
	ids := make([]int64, 0, len(accounts))
	for _, account := range accounts {
		ids = append(ids, account.ID)
	}
	if len(ids) > 0 && h.concurrency != nil {
		if counts, err := h.concurrency.GetAccountConcurrencyBatch(ctx, ids); err == nil {
			for _, account := range accounts {
				value := counts[account.ID]
				account.CurrentConcurrency = &value
			}
		}
	}
	if len(ids) > 0 && h.rpmCache != nil {
		if counts, err := h.rpmCache.GetRPMBatch(ctx, ids); err == nil {
			for _, account := range accounts {
				value := counts[account.ID]
				account.CurrentRPM = &value
			}
		}
	}
}

func (h *VendorPortalHandler) GetGrantedResources(c *gin.Context) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	reader, ok := h.repo.(interface {
		GetVendorGrantedResources(context.Context, int64) (*model.VendorGrantedResources, error)
	})
	if !ok {
		response.Error(c, 503, "Vendor self-service is unavailable")
		return
	}
	resources, err := reader.GetVendorGrantedResources(c.Request.Context(), v.ID)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, resources)
}

func (h *VendorPortalHandler) GetProxyCatalog(c *gin.Context) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	ctx := c.Request.Context()
	proxies, err := h.vendorService.GetVendorProxyCatalog(ctx, v.ID)
	if err != nil {
		response.InternalError(c, "Failed to fetch proxies")
		return
	}
	h.enrichVendorProxies(ctx, proxies)
	response.Success(c, proxies)
}

func (h *VendorPortalHandler) enrichVendorProxies(ctx context.Context, proxies []*model.VendorProxySummary) {
	if reader, ok := h.adminGroups.(interface {
		EnrichVendorProxySummaries(context.Context, []*model.VendorProxySummary)
	}); ok {
		reader.EnrichVendorProxySummaries(ctx, proxies)
	}
}
