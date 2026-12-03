package service

import (
	"context"
	"github.com/Wei-Shaw/sub2api/internal/model"
	"time"
)

type VendorRepository interface {
	AssignProxy(context.Context, int64, int64) error
	Create(context.Context, *model.Vendor) error
	Delete(context.Context, int64) error
	GetByEmail(context.Context, string) (*model.Vendor, error)
	GetByID(context.Context, int64) (*model.Vendor, error)
	GetVendorAccountIDs(context.Context, int64) ([]int64, error)
	GetVendorProxies(context.Context, int64) ([]int64, error)
	List(context.Context) ([]*model.VendorWithStats, error)
	UnassignProxy(context.Context, int64, int64) error
	Update(context.Context, *model.Vendor) error
}

type VendorPortalRepository interface {
	GetVendorAccountSummaries(context.Context, int64) ([]*model.VendorAccountSummary, error)
	GetVendorProxySummaries(context.Context, int64) ([]*model.VendorProxySummary, error)
	GetVendorUsage(context.Context, int64, time.Time, time.Time) (*model.VendorUsageAggregate, error)
}

type VendorProxyCatalogRepository interface {
	GetVendorProxyCatalog(context.Context, int64) ([]*model.VendorProxySummary, error)
}

type VendorUsageDetailsRepository interface {
	GetVendorUsageDetails(context.Context, int64, time.Time, time.Time) (*model.VendorUsageDetails, error)
}

type VendorUsageModelRepository interface {
	GetVendorUsageModelStats(context.Context, int64, time.Time, time.Time) ([]*model.VendorUsageModel, error)
}

type VendorVisibleAccountRepository interface {
	GetVendorVisibleAccountSummaries(context.Context, int64) ([]*model.VendorAccountSummary, error)
}

type VendorGrantRepository interface {
	GetVendorGrants(context.Context, int64) (*model.VendorGrants, error)
	SetVendorGrants(context.Context, int64, *model.VendorGrants) error
}
