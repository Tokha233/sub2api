package service

import (
	"context"
	"reflect"
	"testing"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

func TestRecoveredVendorValidation(t *testing.T) {
	for _, tc := range []struct{ input, want string }{
		{"  LOCAL@Example.Test ", "local@example.test"}, {"Display <a@example.test>", ""},
		{" ", ""}, {"local", ""}, {"a@b", "a@b"},
	} {
		got, err := normalizeVendorEmail(tc.input)
		if got != tc.want || (err == nil) != (tc.want != "") {
			t.Errorf("normalize email %q = (%q, %v)", tc.input, got, err)
		}
	}
	for _, tc := range []struct{ input, want string }{
		{" Active ", "active"}, {"SUSPENDED", "suspended"}, {"", ""}, {"enabled", ""},
	} {
		got, err := normalizeVendorStatus(tc.input)
		if got != tc.want || (err == nil) != (tc.want != "") {
			t.Errorf("normalize status %q = (%q, %v)", tc.input, got, err)
		}
	}
}

func TestRecoveredVendorGrants(t *testing.T) {
	ids := []int64{41, 3, 41, -1, 0, 7}
	if got := normalizeVendorIDs(ids); !reflect.DeepEqual(got, []int64{3, 7, 41}) || ids[0] != 41 {
		t.Fatalf("normalized IDs %v; input %v", got, ids)
	}
	if got := normalizeVendorIDs(nil); got == nil || len(got) != 0 {
		t.Fatalf("empty grant list %#v", got)
	}
	v := &model.Vendor{PolicyTemplateIDs: ids, GroupIDs: []int64{2, 1}, ProxyIDs: []int64{8}}
	grants := grantsFromVendor(v)
	if !reflect.DeepEqual(grants.PolicyTemplateIDs, []int64{3, 7, 41}) || !reflect.DeepEqual(grants.GroupIDs, []int64{1, 2}) {
		t.Fatal(grants)
	}
	applyVendorGrants(v, &model.VendorGrants{GroupIDs: []int64{4, 3, 4}})
	if len(v.PolicyTemplateIDs) != 0 || len(v.ProxyIDs) != 0 || !reflect.DeepEqual(v.GroupIDs, []int64{3, 4}) {
		t.Fatal(v)
	}
	applyVendorGrants(nil, grants)
	applyVendorGrants(v, nil)
}

func TestRecoveredVendorContext(t *testing.T) {
	if id, ok := VendorResourceMutationVendorIDFromContext(nil); id != 0 || ok {
		t.Fatal(id, ok)
	}
	if ctx := WithVendorResourceMutationVendorID(nil, 0); ctx == nil {
		t.Fatal("nil base")
	}
	ctx := WithVendorResourceMutationVendorID(context.Background(), 13)
	if id, ok := VendorResourceMutationVendorIDFromContext(ctx); id != 13 || !ok {
		t.Fatal(id, ok)
	}
	if keep := WithVendorResourceMutationVendorID(ctx, -1); keep != ctx {
		t.Fatal("lost parent")
	}
}
