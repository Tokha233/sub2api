package handler

import (
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
	"sort"
	"strings"
	"time"
)

func (h *VendorPortalHandler) GetCapabilities(c *gin.Context) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	p, err := h.vendorService.GetVendorSelfServicePolicy(c.Request.Context(), v.ID)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, p)
}
func vendorChannelResponseFrom(ch service.Channel, visible map[int64]bool) vendorChannelResponse {
	groupIDs := make([]int64, 0, len(ch.GroupIDs))
	for _, id := range ch.GroupIDs {
		if visible[id] {
			groupIDs = append(groupIDs, id)
		}
	}
	sort.Slice(groupIDs, func(i, j int) bool { return groupIDs[i] < groupIDs[j] })
	modelCount, mappingCount := 0, 0
	for _, p := range ch.ModelPricing {
		modelCount += len(p.Models)
	}
	for _, m := range ch.ModelMapping {
		mappingCount += len(m)
	}
	return vendorChannelResponse{ID: ch.ID, Name: ch.Name, Description: ch.Description, Status: ch.Status, BillingModelSource: ch.BillingModelSource, RestrictModels: ch.RestrictModels, GroupIDs: groupIDs, PricingCount: len(ch.ModelPricing), ModelCount: modelCount, MappingCount: mappingCount, CreatedAt: ch.CreatedAt.UTC().Format(time.RFC3339), UpdatedAt: ch.UpdatedAt.UTC().Format(time.RFC3339)}
}
func vendorChannelMatches(ch vendorChannelResponse, status, search string) bool {
	if status != "" && !strings.EqualFold(status, ch.Status) {
		return false
	}
	needle := strings.ToLower(strings.TrimSpace(search))
	return needle == "" || strings.Contains(strings.ToLower(ch.Name), needle) || strings.Contains(strings.ToLower(ch.Description), needle) || strings.Contains(strings.ToLower(ch.BillingModelSource), needle)
}
func (h *VendorPortalHandler) ListVendorChannels(c *gin.Context) {
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	catalog, ok := h.repo.(service.VendorGroupCatalog)
	if !ok || h.channels == nil {
		response.Error(c, 503, "Vendor channel catalogue is unavailable")
		return
	}
	groups, err := catalog.ListManagedVendorGroups(c.Request.Context(), vendor.ID)
	if err != nil {
		vendorGroupError(c, err)
		return
	}
	visible := make(map[int64]bool, len(groups))
	for _, group := range groups {
		visible[group.ID] = true
	}
	all, err := h.channels.ListAll(c.Request.Context())
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	status, search := strings.TrimSpace(c.Query("status")), strings.TrimSpace(c.Query("search"))
	items := make([]vendorChannelResponse, 0, len(all))
	for _, ch := range all {
		v := vendorChannelResponseFrom(ch, visible)
		if vendorChannelMatches(v, status, search) {
			items = append(items, v)
		}
	}
	sort.SliceStable(items, func(i, j int) bool {
		if items[i].CreatedAt == items[j].CreatedAt {
			return items[i].ID > items[j].ID
		}
		return items[i].CreatedAt > items[j].CreatedAt
	})
	page, size := response.ParsePagination(c)
	start := len(items)
	if page-1 <= len(items)/size {
		start = min((page-1)*size, len(items))
	}
	end := min(start+size, len(items))
	response.Paginated(c, items[start:end], int64(len(items)), page, size)
}
