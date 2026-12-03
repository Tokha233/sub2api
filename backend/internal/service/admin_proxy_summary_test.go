//go:build unit

package service

import (
	"testing"
	"time"

	"github.com/stretchr/testify/require"
)

func TestProxySummaryHealthAndBackupCoverage(t *testing.T) {
	now := time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC)
	deadline := now.Add(7 * 24 * time.Hour)
	second, third := int64(2), int64(3)
	proxies := []Proxy{
		{ID: 1, Name: "Primary", Status: StatusActive, HealthStatus: "frozen", FallbackMode: FallbackModeProxy, BackupProxyID: &second},
		{ID: 2, Name: "Relay", Status: StatusActive, HealthStatus: "unknown", FallbackMode: FallbackModeProxy, BackupProxyID: &third},
		{ID: 3, Name: "Reserve", Status: StatusActive, HealthStatus: "unknown", LastFailureAt: &now, LastSuccessAt: &now, ExpiresAt: &deadline},
	}
	counts := map[int64]int64{1: 4, 2: 2, 3: 3}
	got := BuildProxySummary(proxies, counts, ProxySummaryFilter{}, now)
	require.Equal(t, ProxySummary{Total: 3, Routable: 1, Unavailable: 2, AffectedAccounts: 6, BoundAccounts: 9, BackupCoveredAccounts: 6, ExpiringSoon: 1, SampledAt: now}, got)
	got = BuildProxySummary(proxies, counts, ProxySummaryFilter{Search: "PRIM"}, now)
	require.Equal(t, int64(4), got.BackupCoveredAccounts)
	proxies[1].BackupProxyID = &proxies[0].ID
	got = BuildProxySummary(proxies, counts, ProxySummaryFilter{}, now)
	require.Zero(t, got.BackupCoveredAccounts)
}

func TestAPIKeySelectionChecksBoundProxy(t *testing.T) {
	id := int64(7)
	acct := &Account{Type: AccountTypeAPIKey}
	require.True(t, apiKeyProxyAvailableForSelection(acct))
	acct.ProxyID = &id
	require.False(t, apiKeyProxyAvailableForSelection(acct))
	acct.Proxy = &Proxy{ID: id, Status: StatusActive, HealthStatus: "healthy"}
	require.True(t, apiKeyProxyAvailableForSelection(acct))
	acct.Proxy.ID++
	require.False(t, apiKeyProxyAvailableForSelection(acct))
	acct.Proxy.ID = id
	acct.Proxy.HealthStatus = "degraded"
	require.False(t, apiKeyProxyAvailableForSelection(acct))
}
