package service

import (
	"errors"
	"testing"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

func TestVendorAccountReviewTransitions(t *testing.T) {
	vendor, admin := "vendor", "admin"
	scenarios := []struct {
		name                     string
		action                   VendorAccountAction
		review, status           string
		schedulable              bool
		source                   *string
		allowed, wantSchedulable bool
	}{
		{"approve account in error", VendorApprove, "pending_review", "error", false, nil, true, false},
		{"reject active account", VendorReject, "approved", "active", true, nil, true, false},
		{"pause pending account", VendorPause, "pending_review", "active", true, nil, true, false},
		{"repeat vendor pause", VendorPause, "approved", "active", false, &vendor, true, false},
		{"admin pause blocks vendor", VendorPause, "approved", "active", false, &admin, false, false},
		{"resume after vendor pause", VendorResume, "approved", "active", false, &vendor, true, true},
		{"resume requires prior pause", VendorResume, "approved", "active", true, nil, false, true},
		{"resume requires active status", VendorResume, "approved", "disabled", false, &vendor, false, false},
		{"resume requires approval", VendorResume, "rejected", "active", false, &vendor, false, false},
		{"retire suspended account", VendorRetire, "rejected", "active", false, &admin, true, false},
		{"retirement is terminal", VendorApprove, "retired", "active", false, &vendor, false, false},
	}
	now := time.Date(2026, 1, 1, 12, 0, 0, 0, time.UTC)
	for _, tc := range scenarios {
		t.Run(tc.name, func(t *testing.T) {
			a := model.VendorManagedAccount{ReviewStatus: tc.review, Status: tc.status, Schedulable: tc.schedulable, SuspensionSource: tc.source}
			err := ApplyVendorAccountAction(&a, tc.action, now)
			if tc.allowed && err != nil || !tc.allowed && !errors.Is(err, ErrVendorAccountState) {
				t.Fatalf("unexpected transition result %v", err)
			}
			if a.Schedulable != tc.wantSchedulable {
				t.Fatalf("schedulable = %v, want %v", a.Schedulable, tc.wantSchedulable)
			}
			if !tc.allowed && (a.SuspensionSource != tc.source || a.ReviewStatus != tc.review || a.RetiredAt != nil) {
				t.Fatal("denied transition mutated review metadata")
			}
			if tc.allowed && tc.action == VendorRetire && (a.RetiredAt == nil || !a.RetiredAt.Equal(now)) {
				t.Fatal("missing retirement timestamp")
			}
		})
	}
}
