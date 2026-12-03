package service

import (
	"context"
	"errors"
	"github.com/Wei-Shaw/sub2api/internal/model"
)

type vendorPolicyReader interface {
	GetVendorSelfServicePolicy(context.Context, int64) (*model.VendorSelfServicePolicy, error)
}

func (s *VendorService) GetVendorSelfServicePolicy(ctx context.Context, id int64) (*model.VendorSelfServicePolicy, error) {
	reader, ok := s.repo.(vendorPolicyReader)
	if !ok {
		return nil, errors.New("vendor policies unavailable")
	}
	return reader.GetVendorSelfServicePolicy(ctx, id)
}
