package service

import (
	"context"
	"time"
)

// OnboardingQueueItem contains the operational details displayed in queue listings.
type OnboardingQueueItem struct {
	ID            int64      `json:"id"`
	SessionKey    string     `json:"session_key"`
	Status        string     `json:"status"`
	RuleID        *int64     `json:"rule_id"`
	ProxyID       *int64     `json:"proxy_id"`
	AccountID     *int64     `json:"account_id"`
	FailReason    *string    `json:"fail_reason"`
	Attempts      int        `json:"attempts"`
	LastAttemptAt *time.Time `json:"last_attempt_at"`
	CreatedAt     time.Time  `json:"created_at"`
	UpdatedAt     time.Time  `json:"updated_at"`
	VendorID      *int64     `json:"vendor_id,omitempty"`
}

type OnboardingLogsQuery struct {
	RuleID *int64 `form:"rule_id"`
	Limit  int    `form:"limit"`
	Offset int    `form:"offset"`
}

// OnboardingRepository reads and removes queue records in the administrator or vendor scope.
type OnboardingRepository interface {
	ListRules(ctx context.Context, vendorID *int64) ([]OnboardingRule, error)
	ListQueue(ctx context.Context, vendorID *int64, q QueueItemFilter) ([]OnboardingQueueItem, int64, error)
	QueueStats(ctx context.Context, vendorID *int64) (OnboardingQueueStats, error)
	ListLogs(ctx context.Context, vendorID *int64, q OnboardingLogsQuery) ([]OnboardingLog, int64, error)
	WorkerEnabled(context.Context) bool
	DeleteQueueItems(ctx context.Context, vendorID *int64, ids []int64) error
	DeleteRule(ctx context.Context, vendorID *int64, id int64) error
}
