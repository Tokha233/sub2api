package handler

import (
	"testing"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

func TestVendorPoolSearchUsesProjectedOwnerFields(t *testing.T) {
	vendor := int64(17)
	own := model.VendorAccountSummary{ID: 42, Name: "東京 ＰＯＯＬ-Ａ", OwnerVendorID: &vendor, OwnerUsername: "测试供应商"}
	shared := model.VendorAccountSummary{ID: 43, Name: "账号 #43", OwnerUsername: "平台/管理员"}
	for _, c := range []struct {
		a       *model.VendorAccountSummary
		query   string
		matches bool
	}{
		{&own, "Tokyo", false}, {&own, "ｐｏｏｌ . a", true}, {&own, "17", true}, {&own, "vendor", true}, {&own, "管理员", false},
		{&shared, "管理员", true}, {&shared, "#43", true}, {&shared, "東京", false}, {&shared, "vendor", false},
	} {
		if got := matchesVendorPoolSearch(c.a, normalizeVendorSearchText(c.query)); got != c.matches {
			t.Errorf("account %d, query %q: got %t", c.a.ID, c.query, got)
		}
	}
}

func TestVendorPoolCoolingExpiresAtDeadline(t *testing.T) {
	now := time.Date(2026, 1, 2, 3, 4, 5, 0, time.UTC)
	after := now.Add(time.Nanosecond)
	for _, c := range []struct {
		a       model.VendorAccountSummary
		status  string
		cooling bool
	}{
		{model.VendorAccountSummary{RateLimitResetAt: &now}, "active", false},
		{model.VendorAccountSummary{OverloadUntil: &after}, "active", true},
		{model.VendorAccountSummary{TempUnschedulableUntil: &after}, "active", true},
		{model.VendorAccountSummary{}, "rate_limited", true}, {model.VendorAccountSummary{}, "rate", false},
		{model.VendorAccountSummary{}, "cooldown", true}, {model.VendorAccountSummary{}, "overloaded", true},
	} {
		if got := vendorPoolCooling(&c.a, c.status, now); got != c.cooling {
			t.Errorf("status %q: got %t, want %t", c.status, got, c.cooling)
		}
	}
}
