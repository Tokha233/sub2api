package middleware

import (
	"context"
	"crypto/sha256"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/redis/go-redis/v9"
	"github.com/stretchr/testify/require"
)

type subjectTestBody struct {
	io.Reader
	closed   int
	closeErr error
}

func (b *subjectTestBody) Close() error {
	b.closed++
	return b.closeErr
}

func TestRateLimitFieldPreservesBody(t *testing.T) {
	for _, tc := range []struct {
		name      string
		body      string
		extracted bool
	}{
		{"valid", `{"email":" member@example.test "}`, true},
		{"empty-object", "{}", false},
		{"field-type", `{"email":3}`, false},
		{"empty-body", "", false},
		{"unread-suffix", strings.Repeat("a", (64<<10)+50), false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			c, _ := gin.CreateTestContext(httptest.NewRecorder())
			body := &subjectTestBody{Reader: strings.NewReader(tc.body), closeErr: errors.New("test close result")}
			c.Request = httptest.NewRequest(http.MethodPost, "/", body)
			value, ok := readRateLimitJSONField(c, "email")
			require.Equal(t, tc.extracted, ok)
			if ok {
				require.Equal(t, "member@example.test", value)
			}
			replayed, err := io.ReadAll(c.Request.Body)
			require.NoError(t, err)
			require.Equal(t, tc.body, string(replayed))
			require.Zero(t, body.closed)
			require.ErrorIs(t, c.Request.Body.Close(), body.closeErr)
			require.Equal(t, 1, body.closed)
		})
	}
}

func TestSubjectLimiterRedisFailure(t *testing.T) {
	original := rateLimitRun
	t.Cleanup(func() { rateLimitRun = original })
	expectedKey := fmt.Sprintf("rate_limit:subject:sha256:%x", sha256.Sum256([]byte("member@example.test")))
	calls := 0
	rateLimitRun = func(_ context.Context, _ *redis.Client, key string, window int64) (int64, bool, error) {
		calls++
		require.Equal(t, expectedKey, key)
		require.Equal(t, int64(900_000), window)
		return 0, false, errors.New("test redis failure")
	}
	for _, tc := range []struct {
		name   string
		mode   RateLimitFailureMode
		status int
	}{
		{"fail-close", RateLimitFailClose, http.StatusTooManyRequests},
		{"fail-open", RateLimitFailOpen, http.StatusOK},
	} {
		t.Run(tc.name, func(t *testing.T) {
			router := gin.New()
			router.POST("/", NewRateLimiter(nil).LimitJSONFieldWithOptions("subject", "email", 10, 15*time.Minute, RateLimitOptions{FailureMode: tc.mode}), func(c *gin.Context) { c.Status(http.StatusOK) })
			resp := httptest.NewRecorder()
			router.ServeHTTP(resp, httptest.NewRequest(http.MethodPost, "/", strings.NewReader(`{"email":" Member@Example.Test "}`)))
			require.Equal(t, tc.status, resp.Code)
			if tc.mode == RateLimitFailClose {
				require.Equal(t, "900", resp.Header().Get("Retry-After"))
				require.JSONEq(t, `{"error":"rate limit exceeded","message":"Too many requests, please try again later"}`, resp.Body.String())
			}
		})
	}
	require.Equal(t, 2, calls)
}
