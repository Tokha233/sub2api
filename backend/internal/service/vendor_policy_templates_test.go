package service

import (
	"testing"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

func TestVendorTemplateLimitsMatchBothRepresentations(t *testing.T) {
	limits := VendorTemplateLimits{Priority: 7, Concurrency: 3}
	row, err := newPolicyTemplate(CreatePolicyTemplateRequest{Name: "vendor-owned", Policy: model.PolicyTemplatePolicy{Weight: 12, MaxConcurrent: 18, MaxDailyCost: 2.5}})
	if err != nil {
		t.Fatal(err)
	}
	applyVendorTemplateLimits(row, limits)
	if row.Policy.Weight != 7 || row.Policy.MaxConcurrent != 3 || *row.Concurrency != 3 || row.Policy.MaxDailyCost != 2.5 {
		t.Fatalf("saved quota template has inconsistent limits: %+v", row)
	}
}
