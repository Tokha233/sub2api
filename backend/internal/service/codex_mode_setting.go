package service

import (
	"context"
	"strings"
	"sync"
	"time"
)

type codexModeSetting struct {
	mu      sync.Mutex
	enabled bool
	expires time.Time
}

// The database accepts the words true and false. Other strings fall through
// to the process configuration and the release default.
func (s *SettingService) codexModeIsEnabled(ctx context.Context) bool {
	if s == nil || s.settingRepo == nil {
		return false
	}
	cache := &s.codexMode
	cache.mu.Lock()
	defer cache.mu.Unlock()
	if time.Now().Before(cache.expires) {
		return cache.enabled
	}
	raw, _ := s.settingRepo.GetValue(ctx, "codex_wire_enabled")
	switch strings.ToLower(strings.TrimSpace(raw)) {
	case "true":
		cache.enabled = true
	case "false":
		cache.enabled = false
	default:
		cache.enabled = s.cfg == nil || s.cfg.Gateway.CodexWire.Enabled
	}
	if ctx.Err() == nil {
		cache.expires = time.Now().Add(time.Minute)
	}
	return cache.enabled
}

func (s *OpenAIGatewayService) BlocksMessagesInCodexMode(ctx context.Context, group *Group) bool {
	return s != nil && group != nil && group.Platform == PlatformOpenAI && s.settingService.codexModeIsEnabled(ctx)
}
