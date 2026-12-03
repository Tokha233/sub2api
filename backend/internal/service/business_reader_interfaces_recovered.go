package service

import (
	"context"
	"github.com/Wei-Shaw/sub2api/internal/model"
	"time"
)

type AccountListFilterService interface {
	ListAccountsWithFilters(context.Context, int, int, AccountListFilters) ([]Account, int64, error)
	ListAllAccountsWithFilters(context.Context, AccountListFilters) ([]Account, error)
}

type VendorLifecycleFilteredRepository interface {
	GetVendorLifecycleStatsWithFilters(context.Context, int64, time.Time, time.Time, AccountLifecycleFilters) (*AccountLifecycleStats, error)
}

type VendorLifecycleRepository interface {
	GetVendorLifecycleStats(context.Context, int64, time.Time, time.Time) (*AccountLifecycleStats, error)
}

type VendorMetricsRepository interface {
	GetVendorMetrics(context.Context, int64, time.Time, time.Time) (*AdminMetricsSnapshot, error)
}

type VendorOpsRepository interface {
	GetErrorLogByIDForVendor(context.Context, int64, int64) (*OpsErrorLogDetail, error)
}

type VendorVisibleAccountPageRepository interface {
	GetVendorVisibleAccountSummaryPage(context.Context, int64, int, int, VendorAccountPoolFilters) ([]*model.VendorAccountSummary, int64, error)
}

type accountTotalCostsBatchReader interface {
	GetAccountTotalCostsBatch(context.Context, []int64) (map[int64]*AccountTotalCosts, error)
}
