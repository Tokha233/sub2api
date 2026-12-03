package handler

import (
	"context"
	"net/http"
	"strconv"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func (h *VendorPortalHandler) vendorQuotaAccount(c *gin.Context, platform string) (context.Context, int64, bool) {
	id, err := strconv.ParseInt(strings.TrimSpace(c.Param("id")), 10, 64)
	if err != nil || id <= 0 {
		response.BadRequest(c, "Invalid account ID")
		return nil, 0, false
	}
	ctx, account, ok := h.authorizedVendorAccount(c, id)
	if !ok {
		return nil, 0, false
	}
	if !strings.EqualFold(strings.TrimSpace(account.Platform), platform) || account.Type != service.AccountTypeOAuth {
		response.BadRequest(c, "account provider or type is not eligible for this operation")
		return nil, 0, false
	}
	return ctx, id, true
}

func (h *VendorPortalHandler) QueryVendorGrokQuota(c *gin.Context) {
	ctx, id, ok := h.vendorQuotaAccount(c, service.PlatformGrok)
	if !ok {
		return
	}
	if h.grokQuota == nil {
		response.Error(c, http.StatusServiceUnavailable, "Vendor Grok quota service is unavailable")
		return
	}
	quota, err := h.grokQuota.QueryQuota(ctx, id)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, quota)
}

func (h *VendorPortalHandler) readVendorOpenAIQuota(c *gin.Context) (context.Context, int64, *service.OpenAIQuotaUsage, bool) {
	ctx, id, ok := h.vendorQuotaAccount(c, service.PlatformOpenAI)
	if !ok {
		return nil, 0, nil, false
	}
	if h.openAIQuota == nil {
		response.Error(c, http.StatusServiceUnavailable, "Vendor OpenAI quota service is unavailable")
		return nil, 0, nil, false
	}
	usage, err := h.openAIQuota.QueryUsage(ctx, id)
	if err != nil {
		response.ErrorFrom(c, err)
		return nil, 0, nil, false
	}
	return ctx, id, usage, true
}

func (h *VendorPortalHandler) QueryVendorOpenAIQuota(c *gin.Context) {
	_, id, usage, ok := h.readVendorOpenAIQuota(c)
	if !ok {
		return
	}
	service.NotifyOpenAIAutoResetCredit(id)
	response.Success(c, usage)
}

func (h *VendorPortalHandler) RefreshVendorOpenAIQuota(c *gin.Context) {
	ctx, id, usage, ok := h.readVendorOpenAIQuota(c)
	if !ok {
		return
	}
	if usage == nil {
		response.Error(c, http.StatusInternalServerError, "OpenAI quota query returned an empty result")
		return
	}
	result := struct {
		service.OpenAIQuotaUsage
		CachePersisted        bool `json:"cache_persisted"`
		CreditsCachePersisted bool `json:"credits_cache_persisted"`
	}{OpenAIQuotaUsage: *usage}
	result.CreditsCachePersisted = h.openAIQuota.CacheCreditsSnapshot(ctx, id, usage) == nil
	result.CachePersisted = h.openAIQuota.CacheResetCreditsSnapshot(ctx, id, usage.RateLimitResetCredits) == nil
	service.NotifyOpenAIAutoResetCredit(id)
	vendorID, _ := service.AccountMutationVendorIDFromContext(ctx)
	_ = h.vendorService.RecordVendorAudit(ctx, vendorID, "account.openai_quota.refresh", "account", id, map[string]any{
		"cache_persisted": result.CachePersisted, "credits_cache_persisted": result.CreditsCachePersisted,
	})
	response.Success(c, result)
}
