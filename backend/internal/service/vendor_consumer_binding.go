package service

import (
	"context"

	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
)

var ErrVendorConsumerBindingForbidden = infraerrors.Forbidden("VENDOR_CONSUMER_BINDING_FORBIDDEN", "An active vendor and authenticated ordinary user are required")
var ErrVendorConsumerBindingConflict = infraerrors.Conflict("VENDOR_CONSUMER_BINDING_CONFLICT", "Vendor or consumer is already linked to another account")
var ErrVendorConsumerBindingUnavailable = infraerrors.ServiceUnavailable("VENDOR_CONSUMER_BINDING_UNAVAILABLE", "Consumer account linking is unavailable")

type VendorConsumerBindingReader interface {
	GetConsumerBinding(context.Context, int64) (*VendorConsumerBinding, error)
}

func (s *VendorService) GetConsumerBinding(ctx context.Context, id int64) (*VendorConsumerBinding, error) {
	if id <= 0 {
		return nil, ErrVendorScopeRequired
	}
	r, ok := s.repo.(VendorConsumerBindingReader)
	if !ok {
		return nil, ErrVendorConsumerBindingUnavailable
	}
	return r.GetConsumerBinding(ctx, id)
}

type vendorConsumerBindingWriter interface {
	BindConsumer(context.Context, int64, int64, int64) error
	UnbindConsumer(context.Context, int64, int64) error
}

func (s *VendorService) BindConsumer(ctx context.Context, vendorID, userID, version int64, role string) error {
	if vendorID <= 0 || userID <= 0 || role != RoleUser {
		return ErrVendorConsumerBindingForbidden
	}
	r, ok := s.repo.(vendorConsumerBindingWriter)
	if !ok {
		return ErrVendorConsumerBindingUnavailable
	}
	return r.BindConsumer(ctx, vendorID, userID, version)
}

func (s *VendorService) UnbindConsumer(ctx context.Context, vendorID, userID int64) error {
	r, ok := s.repo.(vendorConsumerBindingWriter)
	if !ok {
		return ErrVendorConsumerBindingUnavailable
	}
	return r.UnbindConsumer(ctx, vendorID, userID)
}

// MatchesConsumerProof verifies the user record locked during a binding change
// against the credential version authenticated earlier in the same request.
func (u *User) MatchesConsumerProof(version int64) bool {
	return u.Role == RoleUser && u.IsActive() && resolvedTokenVersion(u) == version
}
