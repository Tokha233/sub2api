package service

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"time"
)

func accountHealthCredentialsVersion(credentials map[string]any) string {
	data, err := json.Marshal(credentials)
	if err != nil {
		return ""
	}
	digest := sha256.Sum256(data)
	return hex.EncodeToString(digest[:])
}

func accountHealthStateFromValue(value any) AccountHealthState {
	if value == nil {
		return AccountHealthState{}
	}
	data, err := json.Marshal(value)
	if err != nil {
		return AccountHealthState{}
	}
	var state AccountHealthState
	if err := json.Unmarshal(data, &state); err != nil {
		return AccountHealthState{}
	}
	return state
}

func (a *Account) RecordedHealthState() AccountHealthState {
	return accountHealthStateFromValue(a.Extra["account_health"])
}

// BuildAccountLifecycleSummary aggregates persisted health observations at a supplied reference time.
func BuildAccountLifecycleSummary(accounts []Account, now time.Time) AccountLifecycleSummary {
	summary := AccountLifecycleSummary{Total: len(accounts)}
	var ageHours, failureHours float64
	var countAge, countFailure int
	for i := range accounts {
		account := &accounts[i]
		health := account.RecordedHealthState()
		state := health.State
		if state == "" {
			switch account.Status {
			case "error":
				state = "hard_failed"
			case "disabled":
				state = "manual_disabled"
			}
		}
		switch state {
		case "probation":
			summary.Probation++
		case "suspect":
			summary.Suspect++
		case "recovery_pending":
			summary.RecoveryPending++
		case "hard_failed":
			summary.HardFailed++
		case "auth_failed":
			summary.AuthFailed++
		case "credit_exhausted":
			summary.CreditExhausted++
		case "manual_disabled":
			summary.ManualDisabled++
		default:
			summary.Healthy++
		}
		if !health.FirstFailureAt.IsZero() {
			summary.FailureObserved++
		}
		summary.RecoveryAttempts += health.RecoveryAttempts
		if !account.CreatedAt.IsZero() && now.After(account.CreatedAt) {
			ageHours += now.Sub(account.CreatedAt).Hours()
			countAge++
		}
		if !health.FirstFailureAt.IsZero() && now.After(health.FirstFailureAt) {
			failureHours += now.Sub(health.FirstFailureAt).Hours()
			countFailure++
		}
	}
	if countAge > 0 {
		summary.AverageAgeHours = ageHours / float64(countAge)
	}
	if countFailure > 0 {
		summary.AverageFailureAge = failureHours / float64(countFailure)
	}
	return summary
}
