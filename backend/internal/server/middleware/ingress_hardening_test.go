package middleware

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
)

func TestIngressHardening(t *testing.T) {
	for _, tc := range []struct {
		name, method, path string
		status             int
		allow              string
	}{
		{"business path", http.MethodGet, "/demo/environment", 200, ""},
		{"query belongs to business handler", http.MethodGet, "/demo/catalog?example=.env.example", 200, ""},
		{"reserved fixture name", http.MethodGet, "/demo/.env.example/readme", 404, ""},
		{"reserved fixture directory", http.MethodHead, "/demo/.git/sample", 404, ""},
		{"connect", http.MethodConnect, "/demo/catalog", 405, "GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			r := gin.New()
			reached := 0
			r.Use(RequestLogger(), IngressHardening(), func(c *gin.Context) {
				reached++
				c.Next()
			})
			r.NoRoute(func(c *gin.Context) { c.String(200, "fixture page") })
			w := httptest.NewRecorder()
			r.ServeHTTP(w, httptest.NewRequest(tc.method, tc.path, nil))
			require.Equal(t, tc.status, w.Code)
			require.NotEmpty(t, w.Header().Get("X-Request-ID"))
			require.Equal(t, tc.allow, w.Header().Get("Allow"))
			if tc.status == 200 {
				require.Equal(t, 1, reached)
				require.Equal(t, "fixture page", w.Body.String())
			} else {
				require.Zero(t, reached)
				require.Empty(t, w.Body.String())
			}
		})
	}
}

func TestIngressHardeningWithoutRequest(t *testing.T) {
	c, _ := gin.CreateTestContext(httptest.NewRecorder())
	require.NotPanics(t, func() { IngressHardening()(c) })
	require.False(t, c.IsAborted())
}
