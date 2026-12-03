package ctxkey

import "strings"

// ConsumerTrace returns the normalized billing correlation ID or an empty string.
func ConsumerTrace(value string) string {
	value = strings.TrimSpace(strings.ToValidUTF8(value, ""))
	if len(value) < 5 || len(value) > 128 || !strings.HasPrefix(value, "ccg-") {
		return ""
	}
	for _, ch := range value[4:] {
		if ch >= 'a' && ch <= 'z' || ch >= 'A' && ch <= 'Z' || ch >= '0' && ch <= '9' || ch == '-' || ch == '_' {
			continue
		}
		return ""
	}
	return value
}
