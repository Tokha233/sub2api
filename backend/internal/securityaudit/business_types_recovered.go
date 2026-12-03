// Field layouts and tags reconstructed from the deployed amd64 Go type metadata.
package securityaudit

import (
	time "time"
)

type ModerationLogFilter struct {
	DateFrom *time.Time
	DateTo   *time.Time
	TraceID  string
	ClientID string
	Decision string
	Flagged  *bool
	Model    string
}
