package admin

import (
	"fmt"
	"math"
	"strconv"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/service"
)

type accountReadFields struct {
	CreatedBy    *int64             `json:"created_by,omitempty"`
	CCTemplateID *int64             `json:"cc_template_id"`
	Health       *accountHealthView `json:"health,omitempty"`
}

type accountHealthView struct {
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

func readAccountFields(a *service.Account, now time.Time, includeCountdown bool) accountReadFields {
	if a == nil {
		return accountReadFields{}
	}
	state := a.RecordedHealthState()
	h := &accountHealthView{
		Status: "healthy", RecoveryState: "ready", Schedulable: a.Schedulable,
		LastError: strings.TrimSpace(a.ErrorMessage), FailureCount: state.ConsecutiveFailures,
		RecoveryAttempts: state.RecoveryAttempts,
	}
	if !state.NextProbeAt.IsZero() {
		h.NextProbeAt = &state.NextProbeAt
	}
	switch {
	case a.Status == "disabled":
		h.Status, h.RecoveryState = "disabled", "manual"
	case a.Status == "error":
		h.Status, h.RecoveryState = "error", "retrying"
	case !a.Schedulable:
		h.Status, h.RecoveryState = "disabled", "manual"
	default:
		if until, reason := displayedCooldown(a, state, now); !until.IsZero() {
			h.Status, h.RecoveryState, h.CooldownReason = "cooldown", "waiting", reason
			if includeCountdown {
				h.CooldownSeconds = max(1, int64(until.Sub(now)/time.Second))
			}
		}
	}
	return accountReadFields{CreatedBy: a.CreatedBy, CCTemplateID: a.CCTemplateID, Health: h}
}

func displayedCooldown(a *service.Account, state service.AccountHealthState, now time.Time) (time.Time, string) {
	if a.Status == "active" && a.IsOpenAIOAuthLike() {
		var latest time.Time
		var reason string
		for _, window := range []string{"7d", "5h"} {
			prefix := "codex_" + window
			used, err := strconv.ParseFloat(fmt.Sprint(a.Extra[prefix+"_used_percent"]), 64)
			if err != nil || math.IsNaN(used) || math.IsInf(used, 0) || used < 100 {
				continue
			}
			reset, err := time.Parse(time.RFC3339, fmt.Sprint(a.Extra[prefix+"_reset_at"]))
			if err == nil && reset.After(now) && reset.After(latest) {
				latest, reason = reset, "quota_"+window
			}
		}
		if reason != "" {
			return latest, reason
		}
	}
	for _, mark := range []struct {
		until  *time.Time
		reason string
	}{
		{a.RateLimitResetAt, "rate_limit"},
		{a.OverloadUntil, "overload"},
		{a.TempUnschedulableUntil, "temporary_unschedulable"},
	} {
		if mark.until != nil && mark.until.After(now) {
			return *mark.until, mark.reason
		}
	}
	if state.NextProbeAt.After(now) {
		reason := strings.TrimSpace(state.FailureReason)
		if reason == "" {
			reason = "credential_refresh"
		}
		return state.NextProbeAt, reason
	}
	return time.Time{}, ""
}
