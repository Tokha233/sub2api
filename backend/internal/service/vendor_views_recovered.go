package service

import (
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

var ErrVendorScopeRequired = errors.New("vendor scope is required")

type VendorService struct {
	repo VendorRepository
}

func NewVendorService(repo VendorRepository) *VendorService {
	return &VendorService{repo: repo}
}

func (s *VendorService) GetVendorAccountSummaries(ctx context.Context, vendorID int64) ([]*model.VendorAccountSummary, error) {
	if vendorID <= 0 {
		return nil, ErrVendorScopeRequired
	}
	repo, ok := s.repo.(VendorPortalRepository)
	if !ok {
		return nil, fmt.Errorf("vendor portal repository is not available")
	}
	return repo.GetVendorAccountSummaries(ctx, vendorID)
}

func (s *VendorService) GetVendorVisibleAccountSummaries(ctx context.Context, vendorID int64) ([]*model.VendorAccountSummary, error) {
	if vendorID <= 0 {
		return nil, ErrVendorScopeRequired
	}
	if r, ok := s.repo.(VendorVisibleAccountRepository); ok {
		return r.GetVendorVisibleAccountSummaries(ctx, vendorID)
	}
	return s.GetVendorAccountSummaries(ctx, vendorID)
}

func (s *VendorService) GetVendorVisibleAccountSummaryPage(ctx context.Context, vendorID int64, page, pageSize int, filters VendorAccountPoolFilters) ([]*model.VendorAccountSummary, int64, error) {
	if vendorID <= 0 {
		return nil, 0, ErrVendorScopeRequired
	}
	if r, ok := s.repo.(VendorVisibleAccountPageRepository); ok {
		return r.GetVendorVisibleAccountSummaryPage(ctx, vendorID, page, pageSize, filters)
	}
	rows, err := s.GetVendorVisibleAccountSummaries(ctx, vendorID)
	return rows, int64(len(rows)), err
}

func (s *VendorService) GetVendorProxySummaries(ctx context.Context, vendorID int64) ([]*model.VendorProxySummary, error) {
	if vendorID <= 0 {
		return nil, ErrVendorScopeRequired
	}
	repo, ok := s.repo.(VendorPortalRepository)
	if !ok {
		return nil, fmt.Errorf("vendor portal repository is not available")
	}
	return repo.GetVendorProxySummaries(ctx, vendorID)
}

func (s *VendorService) GetVendorProxyCatalog(ctx context.Context, vendorID int64) ([]*model.VendorProxySummary, error) {
	if vendorID <= 0 {
		return nil, ErrVendorScopeRequired
	}
	repo, ok := s.repo.(VendorProxyCatalogRepository)
	if !ok {
		return nil, fmt.Errorf("vendor proxy catalogue is not available")
	}
	return repo.GetVendorProxyCatalog(ctx, vendorID)
}

func (s *VendorService) GetVendorUsage(ctx context.Context, vendorID int64, start, end time.Time) (*model.VendorUsageAggregate, error) {
	if vendorID <= 0 {
		return nil, ErrVendorScopeRequired
	}
	repo, ok := s.repo.(interface {
		GetVendorUsage(context.Context, int64, time.Time, time.Time) (*model.VendorUsageAggregate, error)
	})
	if !ok {
		return nil, fmt.Errorf("vendor portal repository is not available")
	}
	return repo.GetVendorUsage(ctx, vendorID, start, end)
}

func (s *VendorService) GetVendorUsageDetails(ctx context.Context, vendorID int64, start, end time.Time) (*model.VendorUsageDetails, error) {
	if vendorID <= 0 {
		return nil, ErrVendorScopeRequired
	}
	repo, ok := s.repo.(VendorUsageDetailsRepository)
	if !ok {
		return nil, fmt.Errorf("vendor portal repository is not available")
	}
	return repo.GetVendorUsageDetails(ctx, vendorID, start, end)
}

func (s *VendorService) GetVendorUsageModelStats(ctx context.Context, vendorID int64, start, end time.Time) ([]*model.VendorUsageModel, error) {
	if vendorID <= 0 {
		return nil, ErrVendorScopeRequired
	}
	repo, ok := s.repo.(VendorUsageModelRepository)
	if !ok {
		return nil, fmt.Errorf("vendor model usage repository is not available")
	}
	return repo.GetVendorUsageModelStats(ctx, vendorID, start, end)
}

func (s *VendorService) ListVendors(ctx context.Context) ([]*model.VendorWithStats, error) {
	vendors, err := s.repo.List(ctx)
	if err != nil {
		return nil, err
	}
	grantRepo, ok := s.repo.(VendorGrantRepository)
	for _, v := range vendors {
		if v == nil {
			continue
		}
		v.Usage = &model.VendorUsage{
			TodayCost: v.TodayUsage, Cost7d: v.Usage7d, Cost30d: v.Usage30d,
			TodayCostIncludingZeroOutput: v.TodayUsageIncludingZeroOutput,
			Cost7dIncludingZeroOutput:    v.Usage7dIncludingZeroOutput,
			Cost30dIncludingZeroOutput:   v.Usage30dIncludingZeroOutput,
		}
		if !ok {
			continue
		}
		grants, err := grantRepo.GetVendorGrants(ctx, v.ID)
		if err != nil {
			return nil, err
		}
		applyVendorGrants(&v.Vendor, grants)
	}
	return vendors, nil
}
