package service

import (
	"bytes"
	"context"
	"math"

	"github.com/tidwall/gjson"
)

type RequestComplexity string
type requestComplexityKey struct{}

const (
	RequestComplexityNormal        RequestComplexity = "normal"
	RequestComplexityShort         RequestComplexity = "short"
	RequestComplexityLongContext   RequestComplexity = "long_context"
	RequestComplexityCacheCreation RequestComplexity = "cache_creation"
)

func WithRequestComplexity(ctx context.Context, value RequestComplexity) context.Context {
	if ctx == nil {
		ctx = context.Background()
	}
	if value == "" {
		value = RequestComplexityNormal
	}
	return context.WithValue(ctx, requestComplexityKey{}, value)
}

func RequestComplexityFromContext(ctx context.Context) RequestComplexity {
	if ctx != nil {
		if value, ok := ctx.Value(requestComplexityKey{}).(RequestComplexity); ok && value != "" {
			return value
		}
	}
	return RequestComplexityNormal
}

func ClassifyParsedRequestComplexity(p *ParsedRequest) RequestComplexity {
	if p == nil {
		return RequestComplexityNormal
	}
	return classifyRequestComplexity(p.Body.Bytes(), p.MaxTokens)
}

func ClassifyRequestBodyComplexity(body []byte) RequestComplexity {
	maxTokens := 0
	if gjson.ValidBytes(body) {
		v := gjson.GetBytes(body, "max_tokens")
		if v.Type == gjson.Number {
			n := v.Float()
			if n >= 0 && n <= float64(math.MaxInt) && n == math.Trunc(n) {
				maxTokens = int(n)
			}
		}
	}
	return classifyRequestComplexity(body, maxTokens)
}

func classifyRequestComplexity(body []byte, maxTokens int) RequestComplexity {
	switch {
	case len(body) == 0:
		return RequestComplexityNormal
	case bytes.Contains(body, []byte(`"cache_control"`)) && bytes.Contains(body, []byte(`"ephemeral"`)):
		return RequestComplexityCacheCreation
	case len(body) >= 128*1024 || maxTokens >= 8192:
		return RequestComplexityLongContext
	case len(body) <= 16*1024 && maxTokens > 0 && maxTokens <= 2048:
		return RequestComplexityShort
	default:
		return RequestComplexityNormal
	}
}
