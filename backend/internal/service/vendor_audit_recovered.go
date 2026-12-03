package service

import (
	"context"
	"errors"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

var ErrServiceUnavailableVendorAudit = errors.New("vendor self-service is unavailable")

type vendorAuditReader interface {
	ListVendorAudit(context.Context, int64, int) ([]*model.VendorAuditLog, error)
}

func (s *VendorService) ListVendorAudit(ctx context.Context, vendorID int64, limit int) ([]*model.VendorAuditLog, error) {
	repo, ok := s.repo.(vendorAuditReader)
	if !ok {
		return nil, ErrServiceUnavailableVendorAudit
	}
	return repo.ListVendorAudit(ctx, vendorID, limit)
}
