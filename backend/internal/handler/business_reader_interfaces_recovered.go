package handler

import (
	"context"
	"github.com/Wei-Shaw/sub2api/internal/pkg/usagestats"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
	"time"
)

type vendorAccountConcurrencyReader interface {
	GetAccountConcurrencyBatch(context.Context, []int64) (map[int64]int, error)
}

type vendorAccountModelsHandler interface {
	GetAvailableModels(*gin.Context)
}

type vendorAccountReader interface {
	GetAccount(context.Context, int64) (*service.Account, error)
}

type vendorAccountSessionReader interface {
	GetActiveSessionCountBatch(context.Context, []int64, map[int64]time.Duration) (map[int64]int, error)
}

type vendorAccountUsageDetailsReader interface {
	GetPassiveUsage(context.Context, int64) (*service.UsageInfo, error)
	GetTodayStats(context.Context, int64) (*service.WindowStats, error)
	GetUsage(context.Context, int64, ...bool) (*service.UsageInfo, error)
}

type vendorAccountUsageReader interface {
	GetAccountUsageStats(context.Context, int64, time.Time, time.Time) (*usagestats.AccountUsageStatsResponse, error)
}

type vendorChannelCatalog interface {
	ListAll(context.Context) ([]service.Channel, error)
}

type vendorConsumerUserReader interface {
	GetByID(context.Context, int64) (*service.User, error)
}
