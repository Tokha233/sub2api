package middleware

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func IngressHardening() gin.HandlerFunc {
	return func(c *gin.Context) {
		if c.Request == nil {
			c.Next()
			return
		}
		if strings.EqualFold(c.Request.Method, http.MethodConnect) {
			c.Header("Allow", "GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS")
			c.AbortWithStatus(http.StatusMethodNotAllowed)
			return
		}
		if IsSensitiveProbePath(c.Request.URL.Path) {
			c.AbortWithStatus(http.StatusNotFound)
			return
		}
		c.Next()
	}
}

// IsSensitiveProbePath identifies reserved file and directory names before SPA fallback.
func IsSensitiveProbePath(rawPath string) bool {
	path := strings.TrimSpace(rawPath)
	if path == "" {
		return false
	}
	if decoded, err := url.PathUnescape(path); err == nil {
		path = decoded
	}
	path = strings.ReplaceAll(path, "\\", "/")
	path = strings.ToLower(path)
	path = strings.Trim(path, "/")
	if path == "" {
		return false
	}
	if path == "env" || path == "tmunblock.cgi" {
		return true
	}
	for _, segment := range strings.Split(path, "/") {
		switch {
		case segment == ".git":
			return true
		case segment == ".env" || strings.HasPrefix(segment, ".env."):
			return true
		case segment == "docker-compose.yml", segment == "docker-compose.yaml":
			return true
		}
	}
	return strings.Contains(path, "/docker-compose/.env") ||
		strings.HasSuffix(path, "/.env.local") ||
		strings.HasSuffix(path, "/.env.production")
}
