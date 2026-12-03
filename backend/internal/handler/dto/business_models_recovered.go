// Field layouts and tags reconstructed from the deployed amd64 Go type metadata.
package dto

import (
	time "time"
)

type AccountHealth struct {
	Status           string     `json:"status"`
	RecoveryState    string     `json:"recovery_state,omitempty"`
	Schedulable      bool       `json:"schedulable"`
	LastError        string     `json:"last_error,omitempty"`
	FailureCount     int        `json:"failure_count,omitempty"`
	RecoveryAttempts int        `json:"recovery_attempts,omitempty"`
	NextProbeAt      *time.Time `json:"next_probe_at,omitempty"`
	CooldownReason   string     `json:"cooldown_reason,omitempty"`
	CooldownSeconds  int64      `json:"cooldown_seconds,omitempty"`
}
