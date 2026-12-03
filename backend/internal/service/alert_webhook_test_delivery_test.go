package service

import (
	"net/http"
	"net/url"
	"strings"
	"testing"

	"github.com/Wei-Shaw/sub2api/internal/config"
	"github.com/Wei-Shaw/sub2api/internal/model"
)

func TestAlertWebhookResponsePreview(t *testing.T) {
	target, err := url.Parse("https://example.test/hook?token=query-test-marker&group=normal")
	if err != nil {
		t.Fatal(err)
	}
	ch := &model.AlertWebhookChannel{HeadersJSON: map[string]string{"Authorization": "Bearer synthetic-marker", "X-Label": "public-label"}}
	for _, tc := range []struct{ name, body, want string }{
		{"ordinary JSON spacing", "{ \"ok\" : true }", "{ \"ok\" : true }"},
		{"ordinary headers", "public-label", "public-label"},
		{"header echoed", "received Bearer synthetic-marker", "[redacted]"},
		{"credential echoed without scheme", "received synthetic-marker", "[redacted]"},
		{"query value echoed", "query-test-marker", "[redacted]"},
		{"credential crosses byte limit", strings.Repeat("A", 4090) + "synthetic-marker", "[redacted]"},
		{"multi-byte character crosses limit", strings.Repeat("A", 4095) + "好", strings.Repeat("A", 4095)},
		{"postgres text", "a\x00b\xffc", "abc"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			if got := alertResponsePreview([]byte(tc.body), ch, target); got != tc.want {
				t.Errorf("unexpected response preview (%d bytes)", len(got))
			}
		})
	}
}

func TestAlertWebhookExplicitReceiver(t *testing.T) {
	policy := config.URLAllowlistConfig{Enabled: true, AllowPrivateHosts: true, UpstreamHosts: []string{"Receiver.Test", "*.example.test"}}
	if !alertPrivateHostAllowed(policy, "receiver.test") || alertPrivateHostAllowed(policy, "other.example.test") {
		t.Fatal("expected the exact configured receiver only")
	}
	policy.Enabled = false
	if alertPrivateHostAllowed(policy, "receiver.test") {
		t.Fatal("disabled policy must not grant access")
	}
	policy.Enabled = true
	policy.AllowPrivateHosts = false
	if alertPrivateHostAllowed(policy, "receiver.test") {
		t.Fatal("private access must be explicitly granted")
	}
}

func TestAlertWebhookRedirect(t *testing.T) {
	first, _ := http.NewRequest(http.MethodPost, "https://receiver.test/old", nil)
	for _, tc := range []struct {
		target string
		allow  bool
	}{
		{"https://receiver.test/new", true},
		{"https://other.test/new", false},
		{"https://receiver.test:8443/new", false},
		{"http://receiver.test/new", false},
	} {
		req, _ := http.NewRequest(http.MethodPost, tc.target, nil)
		if allow := alertTestRedirect(req, []*http.Request{first}) == nil; allow != tc.allow {
			t.Errorf("unexpected redirect policy for %s", tc.target)
		}
	}
}
