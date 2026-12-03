package service

import (
	"fmt"
	"testing"
	"time"

	"github.com/stretchr/testify/require"
	"github.com/tidwall/gjson"
)

func TestClaudeSamplingAndOutputLimits(t *testing.T) {
	for _, tc := range []struct {
		message, param string
		limit          int64
	}{
		{"`Temperature` is not supported on this model", "temperature", 0},
		{"`top_k` is deprecated with this model", "top_k", 0},
		{"`top_p` is deprecated for this model", "top_p", 0},
		{"`model` is deprecated for this model", "", 0},
		{"unexpected parameter: temperature", "", 0},
		{"max_tokens: 500 > 300, which is the maximum allowed number of output tokens", "", 300},
		{"max_tokens exceeds limit", "", 0},
	} {
		param, limit := claudeParamCorrection(tc.message)
		require.Equal(t, tc.param, param)
		require.Equal(t, tc.limit, limit)
	}
	now := time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC)
	m := claudeParamMemory{}
	m.remember(" Model-A ", "temperature", 0, now)
	m.remember("model-a", "", 256, now)
	original := []byte(`{"max_tokens":512,"temperature":1,"messages":[]}`)
	clamped, changed := m.apply("MODEL-A", original, now.Add(time.Hour))
	require.True(t, changed)
	require.False(t, gjson.GetBytes(clamped, "temperature").Exists())
	require.Equal(t, int64(256), gjson.GetBytes(clamped, "max_tokens").Int())
	require.JSONEq(t, `{"max_tokens":512,"temperature":1,"messages":[]}`, string(original))
	for _, tc := range []struct {
		model string
		at    time.Time
	}{{"unrelated", now}, {"Model-A", now.Add(25 * time.Hour)}} {
		unchanged, changed := m.apply(tc.model, original, tc.at)
		require.False(t, changed)
		require.Equal(t, original, unchanged)
	}
	for i := 0; i < 256; i++ {
		m.remember(fmt.Sprint(i), "top_p", 0, now.Add(time.Duration(i+1)*time.Minute))
	}
	require.Len(t, m.models, 256)
	require.NotContains(t, m.models, "model-a")
}
