package admin

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"

	"github.com/Wei-Shaw/sub2api/internal/service"
)

type delayedBatchRefreshService struct {
	*stubAdminService
	started chan context.Context
	resume  chan struct{}
}

func (s *delayedBatchRefreshService) GetAccountsByIDs(ctx context.Context, ids []int64) ([]*service.Account, error) {
	s.started <- ctx
	select {
	case <-s.resume:
		return nil, nil
	case <-ctx.Done():
		return nil, ctx.Err()
	}
}

func TestBatchRefreshWorkerOutlivesSubmission(t *testing.T) {
	svc := &delayedBatchRefreshService{stubAdminService: newStubAdminService(), started: make(chan context.Context, 1), resume: make(chan struct{})}
	defer close(svc.resume)
	h := &AccountHandler{adminService: svc}
	router := gin.New()
	router.POST("/submit", h.BatchRefresh)
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	req := httptest.NewRequestWithContext(ctx, http.MethodPost, "/submit?async=true", strings.NewReader(`{"account_ids":[4,2,4]}`))
	req.Header.Set("Content-Type", "application/json")
	recorder := httptest.NewRecorder()
	router.ServeHTTP(recorder, req)
	require.Equal(t, http.StatusAccepted, recorder.Code)
	var body struct{ Data batchRefreshSnapshot }
	require.NoError(t, json.Unmarshal(recorder.Body.Bytes(), &body))
	require.Equal(t, "queued", body.Data.Status)
	require.Equal(t, 2, body.Data.Total)
	run := h.batchRefreshRuns.get(body.Data.RunID, "/admin:0")
	require.NotNil(t, run)
	select {
	case worker := <-svc.started:
		cancel()
		require.NoError(t, worker.Err())
	case <-time.After(2 * time.Second):
		t.Fatal("worker did not start")
	}
	require.Equal(t, "running", run.snapshot().Status)
	svc.resume <- struct{}{}
	require.Eventually(t, func() bool { return run.snapshot().Status == "completed_with_errors" }, time.Second, time.Millisecond)
	state := run.snapshot()
	require.Equal(t, 2, state.Completed)
	require.Equal(t, 2, state.Failed)
	require.Equal(t, []batchRefreshIssue{{AccountID: 4, Error: "account not found"}, {AccountID: 2, Error: "account not found"}}, state.Errors)
	state.Errors[0].Error = "changed by reader"
	require.Equal(t, "account not found", run.snapshot().Errors[0].Error)
}

func TestBatchRefreshCountsAndWarnings(t *testing.T) {
	run := &batchRefreshRun{state: batchRefreshSnapshot{Total: 2}}
	run.record(9, "", "fixture warning")
	run.record(10, "", "")
	run.finish(nil)
	state := run.snapshot()
	require.Equal(t, "completed", state.Status)
	require.Equal(t, 2, state.Completed)
	require.Equal(t, 2, state.Success)
	require.Zero(t, state.Failed)
	require.Equal(t, []batchRefreshIssue{{AccountID: 9, Warning: "fixture warning"}}, state.Warnings)
	require.Nil(t, state.Errors)
	run = &batchRefreshRun{state: batchRefreshSnapshot{Total: 2}}
	run.finish(errors.New("database unavailable"))
	state = run.snapshot()
	require.Equal(t, "failed", state.Status)
	require.Zero(t, state.Completed)
	require.Equal(t, []batchRefreshIssue{{Error: "database unavailable"}}, state.Errors)
}

func TestBatchRefreshRunRetention(t *testing.T) {
	var store batchRefreshRuns
	first, ok := store.start("first", 1)
	require.True(t, ok)
	require.Nil(t, store.get(first.state.RunID, "second"))
	for i := 1; i < maxActiveBatchRefreshRuns; i++ {
		_, ok = store.start("other", 1)
		require.True(t, ok)
	}
	_, ok = store.start("first", 1)
	require.False(t, ok)
	first.finish(nil)
	for i := len(store.byID); i <= batchRefreshHistoryThreshold; i++ {
		r, ok := store.start("second", 1)
		require.True(t, ok)
		r.finish(nil)
	}
	require.NotNil(t, store.get(first.state.RunID, "first"))
	require.Len(t, store.byID, batchRefreshHistoryThreshold+1)
	next, ok := store.start("second", 1)
	require.True(t, ok)
	next.finish(nil)
	require.Len(t, store.byID, batchRefreshHistoryThreshold+1)
	active := 0
	for _, r := range store.byID {
		if r.snapshot().Status == "queued" {
			active++
		}
	}
	require.Equal(t, maxActiveBatchRefreshRuns-1, active)
}
