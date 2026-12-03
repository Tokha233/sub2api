package admin

import (
	"context"
	"fmt"
	"net/http"
	"slices"
	"strings"
	"sync"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"golang.org/x/sync/errgroup"
)

const (
	maxBatchRefreshIDs           = 500
	maxActiveBatchRefreshRuns    = 20
	batchRefreshHistoryThreshold = 1000
)

type batchRefreshIssue struct {
	AccountID int64  `json:"account_id,omitempty"`
	Error     string `json:"error,omitempty"`
	Warning   string `json:"warning,omitempty"`
}

type batchRefreshSnapshot struct {
	RunID     string              `json:"run_id"`
	Status    string              `json:"status"`
	Total     int                 `json:"total"`
	Completed int                 `json:"completed"`
	Success   int                 `json:"success"`
	Failed    int                 `json:"failed"`
	Errors    []batchRefreshIssue `json:"errors,omitempty"`
	Warnings  []batchRefreshIssue `json:"warnings,omitempty"`
	UpdatedAt time.Time           `json:"updated_at"`
}

type batchRefreshRun struct {
	mu    sync.Mutex
	owner string
	state batchRefreshSnapshot
}

func (r *batchRefreshRun) snapshot() batchRefreshSnapshot {
	r.mu.Lock()
	defer r.mu.Unlock()
	snapshot := r.state
	snapshot.Errors = slices.Clone(snapshot.Errors)
	snapshot.Warnings = slices.Clone(snapshot.Warnings)
	return snapshot
}

func (r *batchRefreshRun) setStatus(status string) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.state.Status = status
	r.state.UpdatedAt = time.Now().UTC()
}

func (r *batchRefreshRun) record(id int64, message, warning string) {
	r.mu.Lock()
	defer r.mu.Unlock()
	s := &r.state
	s.Completed++
	if message != "" {
		s.Failed++
		s.Errors = append(s.Errors, batchRefreshIssue{AccountID: id, Error: message})
	} else {
		s.Success++
		if warning != "" {
			s.Warnings = append(s.Warnings, batchRefreshIssue{AccountID: id, Warning: warning})
		}
	}
	s.UpdatedAt = time.Now().UTC()
}

func (r *batchRefreshRun) finish(err error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	switch {
	case err != nil:
		r.state.Errors = append(r.state.Errors, batchRefreshIssue{Error: err.Error()})
		r.state.Status = "failed"
	case r.state.Failed > 0:
		r.state.Status = "completed_with_errors"
	default:
		r.state.Status = "completed"
	}
	r.state.UpdatedAt = time.Now().UTC()
}

type batchRefreshRuns struct {
	mu   sync.Mutex
	byID map[string]*batchRefreshRun
}

func (s *batchRefreshRuns) start(owner string, total int) (*batchRefreshRun, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	active := 0
	for id, run := range s.byID {
		run.mu.Lock()
		status := run.state.Status
		run.mu.Unlock()
		switch status {
		case "completed", "completed_with_errors", "failed":
			// The deployed handler prunes before admitting the next run.
			if len(s.byID) > batchRefreshHistoryThreshold {
				delete(s.byID, id)
			}
		default:
			active++
		}
	}
	if active >= maxActiveBatchRefreshRuns {
		return nil, false
	}
	if s.byID == nil {
		s.byID = make(map[string]*batchRefreshRun)
	}
	id := uuid.NewString()
	run := &batchRefreshRun{owner: owner, state: batchRefreshSnapshot{
		RunID: id, Status: "queued", Total: total, UpdatedAt: time.Now().UTC(),
	}}
	s.byID[id] = run
	return run, true
}

func (s *batchRefreshRuns) get(id, owner string) *batchRefreshRun {
	s.mu.Lock()
	defer s.mu.Unlock()
	run := s.byID[id]
	if run == nil || run.owner != owner {
		return nil
	}
	return run
}

func normalizeBatchRefreshAccountIDs(ids []int64) ([]int64, error) {
	if len(ids) == 0 {
		return nil, fmt.Errorf("account_ids is required")
	}
	if len(ids) > maxBatchRefreshIDs {
		return nil, fmt.Errorf("account_ids must not exceed %d entries", maxBatchRefreshIDs)
	}
	unique := make([]int64, 0, len(ids))
	seen := make(map[int64]bool, len(ids))
	for _, id := range ids {
		if id <= 0 {
			return nil, fmt.Errorf("account_ids must contain only positive account IDs")
		}
		if !seen[id] {
			unique = append(unique, id)
			seen[id] = true
		}
	}
	return unique, nil
}

func (h *AccountHandler) BatchRefresh(c *gin.Context) {
	var req struct {
		AccountIDs []int64 `json:"account_ids"`
	}
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	ids, err := normalizeBatchRefreshAccountIDs(req.AccountIDs)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	ctx := c.Request.Context()
	if parseBoolQueryWithDefault(c.Query("async"), false) {
		run, ok := h.batchRefreshRuns.start(c.GetString("auth_method")+"/"+adminActorScope(c), len(ids))
		if !ok {
			response.ErrorWithDetails(c, http.StatusTooManyRequests, fmt.Sprintf("too many batch refresh runs in progress (limit %d); wait for them to finish", maxActiveBatchRefreshRuns), "BATCH_REFRESH_BUSY", nil)
			return
		}
		id := run.state.RunID
		go h.executeBatchRefresh(context.WithoutCancel(ctx), ids, run)
		response.Accepted(c, gin.H{"run_id": id, "status": "queued", "total": len(ids)})
		return
	}

	run := &batchRefreshRun{state: batchRefreshSnapshot{Total: len(ids)}}
	if err := h.executeBatchRefresh(ctx, ids, run); err != nil {
		response.ErrorFrom(c, err)
		return
	}
	s := run.snapshot()
	// Synchronous clients expect both lists even when empty.
	response.Success(c, gin.H{"total": s.Total, "success": s.Success, "failed": s.Failed, "errors": s.Errors, "warnings": s.Warnings})
}

func (h *AccountHandler) GetBatchRefreshRun(c *gin.Context) {
	id := strings.TrimSpace(c.Param("run_id"))
	run := h.batchRefreshRuns.get(id, c.GetString("auth_method")+"/"+adminActorScope(c))
	if run == nil {
		response.NotFound(c, "Batch refresh run not found")
		return
	}
	response.Success(c, run.snapshot())
}

func (h *AccountHandler) executeBatchRefresh(ctx context.Context, ids []int64, run *batchRefreshRun) error {
	run.setStatus("running")
	accounts, err := h.adminService.GetAccountsByIDs(ctx, ids)
	if err != nil {
		run.finish(err)
		return err
	}
	found := make(map[int64]bool, len(accounts))
	for _, account := range accounts {
		if account != nil {
			found[account.ID] = true
		}
	}
	for _, id := range ids {
		if !found[id] {
			run.record(id, "account not found", "")
		}
	}
	var group errgroup.Group
	group.SetLimit(10)
	for _, account := range accounts {
		if account == nil {
			continue
		}
		group.Go(func() error {
			_, warning, err := h.refreshSingleAccount(ctx, account)
			if err != nil {
				run.record(account.ID, err.Error(), "")
			} else {
				run.record(account.ID, "", warning)
			}
			return nil
		})
	}
	err = group.Wait()
	run.finish(err)
	return err
}
