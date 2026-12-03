package service

import (
	"context"
	"errors"
)

type AccountVendorLister interface {
	ListAccountVendors(context.Context, bool) ([]AccountVendorOption, error)
}

func (s *adminServiceImpl) ListAccountVendors(ctx context.Context, includeInactive bool) ([]AccountVendorOption, error) {
	repo, ok := s.accountRepo.(AccountVendorLister)
	if !ok {
		return nil, errors.New("account vendor directory unavailable")
	}
	return repo.ListAccountVendors(ctx, includeInactive)
}
