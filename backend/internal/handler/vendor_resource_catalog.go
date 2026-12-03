package handler

import (
	"context"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/service"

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
	pool := strings.EqualFold(strings.TrimSpace(c.Query("scope")), "pool")
	if pool && (c.Query("page") != "" || c.Query("page_size") != "") {
		page, size := response.ParsePagination(c)
		page = min(page, 1_000_000)
		size = min(size, 100)
		f := service.VendorAccountPoolFilters{
			Query: firstNonEmptyQuery(c, "query", "search"), Platform: c.Query("platform"), Protocol: c.Query("protocol"),
			Type: c.Query("type"), Status: c.Query("status"), GroupID: c.Query("group"), Owner: c.Query("owner"),
			SortBy: firstNonEmptyQuery(c, "sort_by", "sort"), SortOrder: firstNonEmptyQuery(c, "sort_order", "direction"),
		}
		accounts, total, err := h.vendorService.GetVendorVisibleAccountSummaryPage(ctx, v.ID, page, size, f)
		if err != nil {
			response.InternalError(c, "Failed to fetch accounts")
			return
		}
		h.enrichVendorAccountRuntime(ctx, accounts)
		response.Paginated(c, accounts, total, page, size)
		return
	}
	read := h.vendorService.GetVendorAccountSummaries
	if pool {
		read = h.vendorService.GetVendorVisibleAccountSummaries
	}
	accounts, err := read(ctx, v.ID)
	if err != nil {
		response.InternalError(c, "Failed to fetch accounts")
		return
	}
	if query := vendorAccountSearchQuery(c); query != "" {
		matches := make([]*model.VendorAccountSummary, 0, len(accounts))
		for _, a := range accounts {
			if matchesVendorPoolSearch(a, query) {
				matches = append(matches, a)
			}
		}
		accounts = matches
	}
	h.enrichVendorAccountRuntime(ctx, accounts)
	response.Success(c, accounts)
}

func (h *VendorPortalHandler) enrichVendorAccountRuntime(ctx context.Context, accounts []*model.VendorAccountSummary) {
	ids := make([]int64, 0, len(accounts))
	byID := make(map[int64]*model.VendorAccountSummary, len(accounts))
	for _, a := range accounts {
		if a != nil && a.ID > 0 {
			ids = append(ids, a.ID)
			byID[a.ID] = a
		}
	}
	if len(ids) == 0 {
		return
	}
	if h.concurrency != nil {
		if counts, err := h.concurrency.GetAccountConcurrencyBatch(ctx, ids); err == nil {
			for id, n := range counts {
				if a := byID[id]; a != nil {
					a.CurrentConcurrency = &n
				}
			}
		}
	}
	if h.sessions != nil {
		var tracked []int64
		timeouts := map[int64]time.Duration{}
		for _, id := range ids {
			a := byID[id]
			if a.MaxSessions == nil || *a.MaxSessions <= 0 {
				continue
			}
			minutes := 5
			if a.SessionIdleTimeoutMinutes != nil && *a.SessionIdleTimeoutMinutes > 0 {
				minutes = *a.SessionIdleTimeoutMinutes
			}
			tracked = append(tracked, id)
			timeouts[id] = time.Duration(minutes) * time.Minute
		}
		if len(tracked) > 0 {
			if counts, err := h.sessions.GetActiveSessionCountBatch(ctx, tracked, timeouts); err == nil {
				for id, n := range counts {
					if a := byID[id]; a != nil {
						a.ActiveSessions = &n
					}
				}
			}
		}
	}
	if h.rpmCache != nil {
		if counts, err := h.rpmCache.GetRPMBatch(ctx, ids); err == nil {
			for id, n := range counts {
				if a := byID[id]; a != nil && (n != 0 || a.CurrentRPM == nil || *a.CurrentRPM <= 0) {
					a.CurrentRPM = &n
				}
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
