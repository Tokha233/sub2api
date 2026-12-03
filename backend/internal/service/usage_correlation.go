package service

import (
	"context"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/pkg/ctxkey"
)

func usageTraceIDOrContext(ctx context.Context, forwarded string) string {
	if v := ctxkey.ConsumerTrace(forwarded); v != "" {
		return v
	}
	if ctx != nil {
		trace, _ := ctx.Value(ctxkey.ConsumerTraceID).(string)
		if v := ctxkey.ConsumerTrace(trace); v != "" {
			return v
		}
		client, _ := ctx.Value(ctxkey.ClientRequestID).(string)
		if v := ctxkey.ConsumerTrace("ccg-" + strings.TrimSpace(client)); v != "" {
			return v
		}
	}
	return "ccg-" + generateRequestID()
}

func usageMRCorrelationOrContext(ctx context.Context, forwarded *string, key ctxkey.Key) string {
	normalize := func(value string) string {
		value = strings.TrimSpace(value)
		if len(value) > 128 {
			return ""
		}
		for _, c := range value {
			if c < 0x20 || c == 0x7f {
				return ""
			}
		}
		return value
	}
	if forwarded != nil {
		if value := normalize(*forwarded); value != "" {
			return value
		}
	}
	if ctx != nil {
		value, _ := ctx.Value(key).(string)
		return normalize(value)
	}
	return ""
}
