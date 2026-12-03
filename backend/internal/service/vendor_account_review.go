package service

import (
	"context"
	"errors"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

type VendorAccountAction string

const (
	VendorApprove VendorAccountAction = "admin.account.approve"
	VendorReject  VendorAccountAction = "admin.account.reject"
	VendorPause   VendorAccountAction = "account.pause"
	VendorResume  VendorAccountAction = "account.resume"
	VendorRetire  VendorAccountAction = "account.retire"
)

var ErrVendorAccountState = errors.New("Account state does not allow this operation")

type VendorAccountReviewRepository interface {
	ChangeVendorAccountState(context.Context, int64, int64, VendorAccountAction) (*model.VendorManagedAccount, error)
}

// ApplyVendorAccountAction updates a locked account projection for persistence.
func ApplyVendorAccountAction(a *model.VendorManagedAccount, action VendorAccountAction, now time.Time) error {
	if a.ReviewStatus == "retired" {
		return ErrVendorAccountState
	}
	vendorPaused := !a.Schedulable && a.SuspensionSource != nil && *a.SuspensionSource == "vendor"
	switch action {
	case VendorApprove:
		a.ReviewStatus = "approved"
		a.SuspensionSource = nil
		a.Schedulable = a.Status != StatusError
	case VendorReject:
		source := "admin"
		a.SuspensionSource = &source
		a.ReviewStatus = "rejected"
		a.Schedulable = false
	case VendorPause:
		if !vendorPaused && !(a.Schedulable && a.SuspensionSource == nil) {
			return ErrVendorAccountState
		}
		source := "vendor"
		a.SuspensionSource = &source
		a.Schedulable = false
	case VendorResume:
		if !vendorPaused || a.ReviewStatus != "approved" || a.Status != StatusActive {
			return ErrVendorAccountState
		}
		a.SuspensionSource = nil
		a.Schedulable = true
	case VendorRetire:
		a.ReviewStatus = "retired"
		a.RetiredAt = &now
		a.Schedulable = false
	default:
		return ErrVendorAccountState
	}
	return nil
}
