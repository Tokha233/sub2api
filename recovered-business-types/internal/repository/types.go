// Reconstructed from the deployed linux/amd64 Go type descriptors.
package repository

import (
	"time"
)

type groupUsageRollupBuildPlan struct {
	startDate    string
	targetDate   string
	retainedDate string
	rowsFrom     time.Time
	rowsBefore   time.Time
	timezoneName string
}

type usageBillingRequestKey struct {
	requestID string
	apiKeyID  int64
}
