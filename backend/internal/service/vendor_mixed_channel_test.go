package service

import (
	"context"
	"testing"
)

type previewGroupsStub struct {
	VendorRepository
	called, compareMembers bool
}

func (p *previewGroupsStub) VendorGroupPlatforms(_ context.Context, _, _ int64, _ []int64, compareMembers bool) ([]VendorGroupPlatforms, error) {
	p.called, p.compareMembers = true, compareMembers
	return nil, nil
}

func TestVendorMixedChannelCatalogAccess(t *testing.T) {
	for _, test := range []struct {
		name, platform            string
		groupIDs                  []int64
		checkGrants, checkMembers bool
	}{
		{"empty selection needs no group store", "anthropic", nil, false, false},
		{"other platforms still require group authorization", "openai", []int64{7}, true, false},
		{"platform aliases require member comparison", " Claude ", []int64{7}, true, true},
	} {
		t.Run(test.name, func(t *testing.T) {
			repo := &previewGroupsStub{}
			result, err := NewVendorService(repo).CheckVendorMixedChannel(context.Background(), 3, 0, test.platform, test.groupIDs)
			if err != nil || result != nil {
				t.Fatalf("unexpected preview: %v, %v", result, err)
			}
			if repo.called != test.checkGrants || repo.compareMembers != test.checkMembers {
				t.Fatalf("catalog accessed = %v, members requested = %v", repo.called, repo.compareMembers)
			}
		})
	}
}
