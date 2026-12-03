package admin

import (
	"encoding/json"
	"testing"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/stretchr/testify/require"
)

func TestAccountHealthCountdownAtExpiry(t *testing.T) {
	now := time.Date(2031, 1, 1, 0, 0, 0, 0, time.UTC)
	deadline := now.Add(100 * time.Millisecond)
	a := &service.Account{Status: "active", Schedulable: true, RateLimitResetAt: &deadline}
	require.EqualValues(t, 1, readAccountFields(a, now, true).Health.CooldownSeconds)
	require.Zero(t, readAccountFields(a, now, false).Health.CooldownSeconds)
	require.Equal(t, "healthy", readAccountFields(a, deadline, true).Health.Status)
}

func TestAccountWriteOutcomeInFullResponse(t *testing.T) {
	a := service.Account{Status: "active", Overwritten: true, RestoredFromArchive: true}
	h := &AccountHandler{}
	resp := h.buildAccountResponseWithRuntime(t.Context(), &a)
	raw, err := json.Marshal(resp)
	require.NoError(t, err)
	var body map[string]any
	require.NoError(t, json.Unmarshal(raw, &body))
	require.Equal(t, true, body["overwritten"])
	require.Equal(t, true, body["restored_from_archive"])
	require.Contains(t, body, "cc_template_id")
	require.Nil(t, body["cc_template_id"])
}
