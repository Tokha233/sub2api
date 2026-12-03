package handler

import (
	"strings"
	"unicode"

	"github.com/gin-gonic/gin"
	"golang.org/x/text/unicode/norm"
)

func normalizeVendorSearchText(value string) string {
	text := strings.ToLower(norm.NFKC.String(value))
	return strings.Map(func(r rune) rune {
		if unicode.IsSpace(r) {
			return -1
		}
		switch r {
		case '-', '.', '/', ':', '@', '\\', '_':
			return -1
		}
		return r
	}, text)
}

func vendorAccountSearchQuery(c *gin.Context) string {
	query := strings.TrimSpace(c.Query("query"))
	if query == "" {
		query = strings.TrimSpace(c.Query("search"))
	}
	if len(query) > 100 {
		query = query[:100]
	}
	return normalizeVendorSearchText(query)
}

func firstNonEmptyQuery(c *gin.Context, keys ...string) string {
	for _, key := range keys {
		if value := strings.TrimSpace(c.Query(key)); value != "" {
			return value
		}
	}
	return ""
}
