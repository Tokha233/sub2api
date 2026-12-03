// Reconstructed from the responseRequestID function in the deployed executable.
package service

import (
	"net/http"
	"strings"
)

func responseRequestID(response *http.Response) string {
	if response == nil || response.Header == nil {
		return ""
	}
	return strings.TrimSpace(response.Header.Get("x-request-id"))
}

func hasObservedOpenAIUsage(r *OpenAIForwardResult) bool {
	if r == nil {
		return false
	}
	u := &r.Usage
	if u.InputTokens > 0 || u.OutputTokens > 0 || u.CacheCreationInputTokens > 0 ||
		u.CacheCreation5mTokens > 0 || u.CacheCreation1hTokens > 0 || u.CacheReadInputTokens > 0 ||
		u.ImageInputTokens > 0 || u.ImageOutputTokens > 0 {
		return true
	}
	if r.ImageCount > 0 || r.VideoCount > 0 || r.WebSearchCalls > 0 || r.SearchCount > 0 {
		return true
	}
	return r.AudioUsage != nil && r.AudioUsage.DurationOrUnits > 0
}
