package service

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/tidwall/gjson"
)

var deprecatedClaudeParam = regexp.MustCompile("(?i)`([a-z_][a-z0-9_]*)`" + `\s+is\s+(?:deprecated|not\s+supported)\s+(?:for|on|with)\s+this\s+model`)
var claudeOutputCap = regexp.MustCompile(`(?i)max_tokens:\s*(\d+)\s*>\s*(\d+),\s*which is the maximum allowed number of output tokens`)

var claudeSamplingParams = [...]string{"temperature", "top_k", "top_p"}

type claudeModelParamLimits struct {
	samplingUntil  [3]time.Time
	maxTokens      int64
	maxTokensUntil time.Time
	updated        time.Time
}

type claudeParamMemory struct {
	mu     sync.RWMutex
	models map[string]claudeModelParamLimits
}

// An upstream error can change only the three sampling knobs and the output limit.
func claudeParamCorrection(message string) (string, int64) {
	if match := deprecatedClaudeParam.FindStringSubmatch(message); len(match) == 2 {
		name := strings.ToLower(match[1])
		for _, param := range claudeSamplingParams {
			if name == param {
				return name, 0
			}
		}
	}
	if match := claudeOutputCap.FindStringSubmatch(message); len(match) == 3 {
		if limit, err := strconv.ParseInt(match[2], 10, 64); err == nil && limit > 0 {
			return "", limit
		}
	}
	return "", 0
}

func (m *claudeParamMemory) remember(model, name string, limit int64, now time.Time) {
	key := strings.ToLower(strings.TrimSpace(model))
	if key == "" || (name == "" && limit <= 0) {
		return
	}
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.models == nil {
		m.models = make(map[string]claudeModelParamLimits)
	}
	row, found := m.models[key]
	if !found && len(m.models) >= 256 {
		var oldest string
		for id, item := range m.models {
			if oldest == "" || item.updated.Before(m.models[oldest].updated) {
				oldest = id
			}
		}
		delete(m.models, oldest)
	}
	expires := now.Add(24 * time.Hour)
	for i, param := range claudeSamplingParams {
		if name == param {
			row.samplingUntil[i] = expires
		}
	}
	if limit > 0 {
		row.maxTokens = limit
		row.maxTokensUntil = expires
	}
	row.updated = now
	m.models[key] = row
}

func applyClaudeParamCorrection(body []byte, param string, limit int64) ([]byte, bool) {
	if param != "" && gjson.GetBytes(body, param).Exists() {
		return deleteJSONPathBytes(body, param)
	}
	if limit > 0 {
		v := gjson.GetBytes(body, "max_tokens")
		if v.Type == gjson.Number && v.Int() > limit {
			return setJSONValueBytes(body, "max_tokens", limit)
		}
	}
	return body, false
}

func (m *claudeParamMemory) apply(model string, body []byte, now time.Time) ([]byte, bool) {
	m.mu.RLock()
	entry, found := m.models[strings.ToLower(strings.TrimSpace(model))]
	m.mu.RUnlock()
	if !found {
		return body, false
	}
	changed := false
	for i, param := range claudeSamplingParams {
		if entry.samplingUntil[i].After(now) {
			next, ok := applyClaudeParamCorrection(body, param, 0)
			body, changed = next, changed || ok
		}
	}
	if entry.maxTokensUntil.After(now) {
		next, ok := applyClaudeParamCorrection(body, "", entry.maxTokens)
		body, changed = next, changed || ok
	}
	return body, changed
}

// Keep the first error response readable if preparing or sending the retry fails.
func (s *GatewayService) retryClaudeAPIKeyParams(ctx context.Context, c *gin.Context, account *Account, resp *http.Response, body []byte, token, tokenType, model, proxyURL string, stream bool) (*http.Response, []byte, bool) {
	if account == nil || account.Platform != PlatformAnthropic || account.Type != AccountTypeAPIKey || resp == nil || resp.StatusCode != http.StatusBadRequest || resp.Body == nil {
		return resp, nil, false
	}
	raw, readErr := s.readUpstreamErrorBody(resp)
	_ = resp.Body.Close()
	resp.Body = io.NopCloser(bytes.NewReader(raw))
	if readErr != nil {
		return resp, nil, false
	}
	message := extractUpstreamErrorMessage(raw)
	name, limit := claudeParamCorrection(message)
	if name == "" && limit == 0 {
		return resp, nil, false
	}
	s.claudeParams.remember(model, name, limit, time.Now())
	corrected, changed := applyClaudeParamCorrection(body, name, limit)
	if !changed {
		return resp, nil, false
	}

	detail, _ := json.Marshal(map[string]any{
		"body_sha256": fmt.Sprintf("%x", sha256.Sum256(raw)), "body_size": len(raw),
		"message_sha256": fmt.Sprintf("%x", sha256.Sum256([]byte(message))), "message_size": len(message),
		"error_type": gjson.GetBytes(raw, "error.type").String(), "error_code": gjson.GetBytes(raw, "error.code").String(),
	})
	proxyID, proxyName := opsUpstreamProxyAttribution(account)
	appendOpsUpstreamError(c, OpsUpstreamErrorEvent{Platform: account.Platform, AccountID: account.ID,
		ProxyID: proxyID, ProxyName: proxyName, Kind: "request_param_rectified", UpstreamStatusCode: resp.StatusCode,
		UpstreamRequestID: resp.Header.Get("x-request-id"), Message: sanitizeUpstreamErrorMessage(message), Detail: string(detail)})

	upstream, release := detachStreamUpstreamContext(ctx, stream)
	req, wire, err := s.buildUpstreamRequest(upstream, c, account, corrected, token, tokenType, model, stream, false)
	release()
	if err != nil {
		return resp, nil, false
	}
	next, err := s.httpUpstream.DoWithTLS(req, proxyURL, account.ID, account.Concurrency, s.tlsFPProfileService.ResolveTLSProfile(account))
	if err != nil {
		if next != nil && next.Body != nil {
			_ = next.Body.Close()
		}
		return resp, nil, false
	}
	return next, wire, true
}
