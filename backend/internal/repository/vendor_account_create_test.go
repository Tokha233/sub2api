package repository

import (
	"testing"

	dbent "github.com/Wei-Shaw/sub2api/ent"
	"github.com/Wei-Shaw/sub2api/internal/service"
)

func TestVendorInventoryPreservesReviewState(t *testing.T) {
	for _, tc := range []struct {
		name, review, hold           string
		scheduled, blocked, expected bool
	}{
		{"approved", "approved", "", true, false, true},
		{"awaiting review", "pending_review", "", false, false, false},
		{"operator hold", "approved", "admin", false, true, false},
		{"retired", "retired", "", false, true, false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			current := &dbent.Account{Status: service.StatusActive, Schedulable: tc.scheduled}
			next := &service.Account{Schedulable: true}
			err := applyVendorReviewState(current, next, tc.review, tc.hold)
			if (err != nil) != tc.blocked || (err == nil && next.Schedulable != tc.expected) {
				t.Fatalf("review=%q schedulable=%v err=%v", tc.review, next.Schedulable, err)
			}
		})
	}
}
