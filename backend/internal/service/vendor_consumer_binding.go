package service

import (
	"context"
	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
)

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
