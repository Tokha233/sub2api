package service

import "context"

type OnboardingLogsQuery struct {
	RuleID *int64 `form:"rule_id"`
	Limit  int    `form:"limit"`
	Offset int    `form:"offset"`
}

// OnboardingReportReader reads global inventory for an administrator or the recorded vendor's own inventory.
type OnboardingReportReader interface {
	ListRules(ctx context.Context, vendorID *int64) ([]OnboardingRule, error)
	QueueStats(ctx context.Context, vendorID *int64) (OnboardingQueueStats, error)
	ListLogs(ctx context.Context, vendorID *int64, q OnboardingLogsQuery) ([]OnboardingLog, int64, error)
	WorkerEnabled(context.Context) bool
}
