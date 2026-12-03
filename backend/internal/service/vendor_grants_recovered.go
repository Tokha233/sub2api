package service

import (
	"sort"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

func normalizeVendorIDs(ids []int64) []int64 {
	seen := make(map[int64]struct{}, len(ids))
	out := make([]int64, 0, len(ids))
	for _, id := range ids {
		if id <= 0 {
			continue
		}
		if _, exists := seen[id]; exists {
			continue
		}
		seen[id] = struct{}{}
		out = append(out, id)
	}
	sort.Slice(out, func(i, j int) bool { return out[i] < out[j] })
	return out
}

func grantsFromVendor(vendor *model.Vendor) *model.VendorGrants {
	return &model.VendorGrants{
		PolicyTemplateIDs: normalizeVendorIDs(vendor.PolicyTemplateIDs),
		CCTemplateIDs:     normalizeVendorIDs(vendor.CCTemplateIDs),
		GroupIDs:          normalizeVendorIDs(vendor.GroupIDs),
		ProxyIDs:          normalizeVendorIDs(vendor.ProxyIDs),
	}
}

func applyVendorGrants(vendor *model.Vendor, grants *model.VendorGrants) {
	if vendor == nil || grants == nil {
		return
	}
	vendor.PolicyTemplateIDs = normalizeVendorIDs(grants.PolicyTemplateIDs)
	vendor.CCTemplateIDs = normalizeVendorIDs(grants.CCTemplateIDs)
	vendor.GroupIDs = normalizeVendorIDs(grants.GroupIDs)
	vendor.ProxyIDs = normalizeVendorIDs(grants.ProxyIDs)
}
