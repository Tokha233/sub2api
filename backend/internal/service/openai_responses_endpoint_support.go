package service

import (
	"github.com/tidwall/gjson"
	"net/http"
	"regexp"
	"strings"
)

var openAIResponsesUnsupportedCodes = map[string]struct{}{
	"invalid_responses_api_request":    {},
	"responses_api_not_supported":      {},
	"responses_api_unsupported":        {},
	"responses_endpoint_not_found":     {},
	"responses_endpoint_not_supported": {},
	"responses_method_not_allowed":     {},
	"responses_not_supported":          {},
	"responses_route_not_found":        {},
	"unsupported_responses_api":        {},
	"unsupported_responses_endpoint":   {},
}

var openAIResponsesUnsupportedMessages = []*regexp.Regexp{
	regexp.MustCompile(`(?i)^invalid (?:url|endpoint)\s*\(\s*(?:post\s+)?/v1/responses\s*\)[.!]?$`),
	regexp.MustCompile(`(?i)^(?:unknown|unsupported|unrecognized|missing)\s+(?:api\s+)?(?:route|endpoint)(?:\s+for)?[: ]+\s*(?:post\s+)?/v1/responses[.!]?$`),
	regexp.MustCompile(`(?i)^(?:no\s+(?:api\s+)?(?:route|endpoint)(?:\s+found)?\s+for|route not found for|endpoint not found for|method not allowed for|unsupported method for)\s+(?:post\s+)?/v1/responses[.!]?$`),
	regexp.MustCompile(`(?i)^(?:post\s+)?/v1/responses(?:\s+(?:endpoint|route))?\s+(?:was\s+|is\s+)?(?:not found|unsupported|not supported|method not allowed)[.!]?$`),
	regexp.MustCompile(`(?i)^(?:not found|method not allowed|unsupported endpoint)\s*\(\s*(?:post\s+)?/v1/responses\s*\)[.!]?$`),
	regexp.MustCompile(`(?i)^cannot\s+post\s+/v1/responses[.!]?$`),
	regexp.MustCompile(`(?i)^(?:route|endpoint)\s+(?:post\s+)?/v1/responses\s+(?:was\s+|is\s+)?(?:not found|unsupported|not supported)[.!]?$`),
	regexp.MustCompile(`(?i)^the requested (?:url|route|endpoint)\s+/v1/responses\s+(?:was\s+|is\s+)?(?:not found|unsupported|not supported)[.!]?$`),
	regexp.MustCompile(`(?i)^(?:not found|method not allowed|unsupported endpoint):\s*(?:post\s+)?/v1/responses[.!]?$`),
}

var invalidResponsesAPIRequest = regexp.MustCompile(`(?i)^invalid\s+responses\s+api\s+request[.!]?$`)

var openAIResponsesErrorPaths = []struct{ code, kind, message string }{
	{"error.code", "error.type", "error.message"},
	{"response.error.code", "response.error.type", "response.error.message"},
	{"detail.code", "detail.type", "detail.message"},
	{"code", "type", "message"},
}

func isOpenAIResponsesEndpointUnsupported(status int, body []byte) bool {
	if status != http.StatusBadRequest && status != http.StatusNotFound && status != http.StatusMethodNotAllowed {
		return false
	}
	if status == http.StatusBadRequest && invalidResponsesAPIRequest.MatchString(strings.TrimSpace(string(body))) {
		return true
	}
	if !gjson.ValidBytes(body) || !gjson.ParseBytes(body).IsObject() {
		return false
	}
	for _, p := range openAIResponsesErrorPaths {
		if status == http.StatusBadRequest {
			if normalizeOpenAIResponsesUnsupportedCode(gjson.GetBytes(body, p.code).String()) == "invalid_responses_api_request" ||
				normalizeOpenAIResponsesUnsupportedCode(gjson.GetBytes(body, p.kind).String()) == "invalid_responses_api_request" ||
				invalidResponsesAPIRequest.MatchString(gjson.GetBytes(body, p.message).String()) {
				return true
			}
			continue
		}
		if _, ok := openAIResponsesUnsupportedCodes[normalizeOpenAIResponsesUnsupportedCode(gjson.GetBytes(body, p.code).String())]; ok {
			return true
		}
		if _, ok := openAIResponsesUnsupportedCodes[normalizeOpenAIResponsesUnsupportedCode(gjson.GetBytes(body, p.kind).String())]; ok {
			return true
		}
		if isAnchoredOpenAIResponsesUnsupportedMessage(gjson.GetBytes(body, p.message).String()) {
			return true
		}
	}
	return false
}

func normalizeOpenAIResponsesUnsupportedCode(value string) string {
	value = strings.ToLower(strings.TrimSpace(value))
	return strings.NewReplacer("-", "_", ".", "_", " ", "_").Replace(value)
}

func isAnchoredOpenAIResponsesUnsupportedMessage(value string) bool {
	value = strings.TrimSpace(value)
	for _, pattern := range openAIResponsesUnsupportedMessages {
		if pattern.MatchString(value) {
			return true
		}
	}
	return false
}
