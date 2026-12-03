//go:build unit

package service

import (
	"context"
	"testing"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/config"
	"github.com/stretchr/testify/require"
)

func TestCodexModeMessagesDispatch(t *testing.T) {
	openAI := &Group{Platform: PlatformOpenAI, AllowMessagesDispatch: true}
	for _, tc := range []struct {
		stored            string
		fallback, blocked bool
	}{
		{"", true, true}, {"", false, false},
		{" FaLsE ", true, false}, {"TRUE", false, true},
		{"0", true, true}, {"off", true, true}, {"1", false, false},
	} {
		cfg := &config.Config{}
		cfg.Gateway.CodexWire.Enabled = tc.fallback
		repo := &settingRepoStub{values: map[string]string{"codex_wire_enabled": tc.stored}}
		settings := &SettingService{settingRepo: repo, cfg: cfg}
		svc := &OpenAIGatewayService{settingService: settings}
		require.False(t, svc.BlocksMessagesInCodexMode(context.Background(), &Group{Platform: PlatformAnthropic}))
		require.Equal(t, tc.blocked, svc.BlocksMessagesInCodexMode(context.Background(), openAI), tc)
		repo.values["codex_wire_enabled"] = "false"
		require.Equal(t, tc.blocked, svc.BlocksMessagesInCodexMode(context.Background(), openAI), tc)
		require.Equal(t, 1, repo.getValueCalls)
		settings.codexMode.expires = time.Time{}
		require.False(t, svc.BlocksMessagesInCodexMode(context.Background(), openAI))
	}
}
