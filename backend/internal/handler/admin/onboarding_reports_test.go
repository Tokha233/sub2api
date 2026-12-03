package admin

import (
	"context"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
)

type onboardingLogRecorder struct {
	service.OnboardingReportReader
	queries []service.OnboardingLogsQuery
	scopes  []*int64
}

func (r *onboardingLogRecorder) ListLogs(_ context.Context, vendorID *int64, q service.OnboardingLogsQuery) ([]service.OnboardingLog, int64, error) {
	r.scopes = append(r.scopes, vendorID)
	r.queries = append(r.queries, q)
	return []service.OnboardingLog{}, 0, nil
}

func TestOnboardingLogQueryKeepsExplicitZeroRule(t *testing.T) {
	repo := new(onboardingLogRecorder)
	h := NewOnboardingHandler(repo)
	router := gin.New()
	router.GET("/logs", h.ListLogs)
	for _, tc := range []struct {
		query  string
		status int
	}{
		{"?rule_id=abc", http.StatusBadRequest}, {"", http.StatusOK}, {"?rule_id=0&offset=1&limit=2", http.StatusOK},
	} {
		res := httptest.NewRecorder()
		router.ServeHTTP(res, httptest.NewRequest(http.MethodGet, "/logs"+tc.query, nil))
		require.Equal(t, tc.status, res.Code)
	}
	require.Len(t, repo.queries, 2)
	require.Nil(t, repo.queries[0].RuleID)
	require.NotNil(t, repo.queries[1].RuleID)
	require.Zero(t, *repo.queries[1].RuleID)
	require.Equal(t, 1, repo.queries[1].Offset)
	require.Equal(t, 2, repo.queries[1].Limit)
	require.Nil(t, repo.scopes[0])
	require.Nil(t, repo.scopes[1])
}
