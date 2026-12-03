package service

import (
	"bytes"
	"context"
	"encoding/json"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
)

func TestRecoveredRequestComplexity(t *testing.T) {
	for _, tc := range []struct {
		size, tokens int
		want         RequestComplexity
	}{
		{0, 8192, RequestComplexityNormal}, {1, 0, RequestComplexityNormal}, {1, -1, RequestComplexityNormal}, {1, 1, RequestComplexityShort},
		{16384, 2048, RequestComplexityShort}, {16385, 2048, RequestComplexityNormal}, {100, 2049, RequestComplexityNormal},
		{131071, 8191, RequestComplexityNormal}, {131072, 1, RequestComplexityLongContext}, {12, 8192, RequestComplexityLongContext},
	} {
		body := bytes.Repeat([]byte{'x'}, tc.size)
		p := &ParsedRequest{Body: NewRequestBodyRef(body), MaxTokens: tc.tokens}
		require.Equal(t, tc.want, ClassifyParsedRequestComplexity(p))
	}
	for _, tc := range []struct {
		body string
		want RequestComplexity
	}{
		{`{"max_tokens":"4"}`, RequestComplexityNormal}, {`{"max_tokens":4.25}`, RequestComplexityNormal},
		{`{"max_tokens":4.0}`, RequestComplexityShort}, {`{"max_tokens":1e4}`, RequestComplexityLongContext},
		{`{"max_tokens":12000`, RequestComplexityNormal},
		{`{"max_tokens":12000,"cache_control":{"type":"ephemeral"}}`, RequestComplexityCacheCreation},
		{`{"value":"cache_control","other":"ephemeral"}`, RequestComplexityCacheCreation},
	} {
		require.Equal(t, tc.want, ClassifyRequestBodyComplexity([]byte(tc.body)))
	}
	require.Equal(t, RequestComplexityNormal, ClassifyParsedRequestComplexity(nil))
	require.Equal(t, RequestComplexityNormal, RequestComplexityFromContext(nil))
	require.Equal(t, RequestComplexityNormal, RequestComplexityFromContext(WithRequestComplexity(context.Background(), "")))
	require.Equal(t, RequestComplexityCacheCreation, RequestComplexityFromContext(WithRequestComplexity(nil, RequestComplexityCacheCreation)))
}

func TestRecoveredSetupTokenBudget(t *testing.T) {
	a := &Account{Platform: PlatformAnthropic, Type: AccountTypeSetupToken}
	require.Equal(t, 250000, SetupTokenRequestBudgetLimit(a))
	for _, v := range []any{-1, 0, "invalid", nil} {
		a.Extra = map[string]any{"setup_token_max_input_tokens": v}
		require.Equal(t, 250000, SetupTokenRequestBudgetLimit(a))
	}
	a.Extra = map[string]any{"setup_token_max_input_tokens": " 4 "}
	require.Equal(t, 4, SetupTokenRequestBudgetLimit(a))
	for _, p := range []*ParsedRequest{nil, {}, {Body: NewRequestBodyRef([]byte(strings.Repeat("x", 16)))}} {
		require.NoError(t, EnforceSetupTokenRequestBudget(nil, a, p))
	}
	for _, protocol := range []string{"anthropic", "chat_completions", "responses"} {
		rec := httptest.NewRecorder()
		c, _ := gin.CreateTestContext(rec)
		p := &ParsedRequest{protocol: protocol, Body: NewRequestBodyRef([]byte(strings.Repeat("x", 17)))}
		err := EnforceSetupTokenRequestBudget(c, a, p)
		require.EqualError(t, err, "request input-token estimate 5 exceeds account budget 4")
		require.Equal(t, 413, rec.Code)
		require.True(t, IsResponseCommitted(c))
		var envelope map[string]any
		require.NoError(t, json.Unmarshal(rec.Body.Bytes(), &envelope))
		inner := envelope["error"].(map[string]any)
		if protocol == "responses" {
			require.Equal(t, "invalid_request_error", inner["code"])
		} else {
			require.Equal(t, "invalid_request_error", inner["type"])
		}
		if protocol == "anthropic" {
			require.Equal(t, "error", envelope["type"])
		} else {
			require.NotContains(t, envelope, "type")
		}
	}
	for _, other := range []*Account{nil, {Platform: PlatformAnthropic, Type: AccountTypeOAuth}, {Platform: PlatformAnthropic, Type: AccountTypeAPIKey}, {Platform: PlatformOpenAI, Type: AccountTypeSetupToken}} {
		require.Zero(t, SetupTokenRequestBudgetLimit(other))
	}
}
