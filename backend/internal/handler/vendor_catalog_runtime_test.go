package handler

import (
	"context"
	"testing"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/stretchr/testify/require"
)

type catalogRPMFixture struct{ service.RPMCache }

func (catalogRPMFixture) GetRPMBatch(context.Context, []int64) (map[int64]int, error) {
	return map[int64]int{1: 0, 2: 7, 3: 0}, nil
}

type catalogSessionFixture struct {
	service.SessionLimitCache
	ids      []int64
	timeouts map[int64]time.Duration
}

func (s *catalogSessionFixture) GetActiveSessionCountBatch(_ context.Context, ids []int64, timeouts map[int64]time.Duration) (map[int64]int, error) {
	s.ids, s.timeouts = ids, timeouts
	return map[int64]int{1: 0, 2: 3}, nil
}

func TestVendorCatalogRuntimePreservesLedgerRPMAndUsesPerAccountTimeout(t *testing.T) {
	five, two, limit := 5, 2, 10
	rows := []*model.VendorAccountSummary{
		{ID: 1, CurrentRPM: &five, MaxSessions: &limit},
		{ID: 2, CurrentRPM: &five, MaxSessions: &limit, SessionIdleTimeoutMinutes: &two},
		{ID: 3}, nil,
	}
	sessions := new(catalogSessionFixture)
	h := VendorPortalHandler{rpmCache: catalogRPMFixture{}, sessions: sessions}
	h.enrichVendorAccountRuntime(context.Background(), rows)
	require.Equal(t, []int64{1, 2}, sessions.ids)
	require.Equal(t, map[int64]time.Duration{1: 5 * time.Minute, 2: 2 * time.Minute}, sessions.timeouts)
	require.Equal(t, 5, *rows[0].CurrentRPM)
	require.Equal(t, 7, *rows[1].CurrentRPM)
	require.Equal(t, 0, *rows[2].CurrentRPM)
	require.Equal(t, 0, *rows[0].ActiveSessions)
	require.Equal(t, 3, *rows[1].ActiveSessions)
	require.Nil(t, rows[2].ActiveSessions)
}
