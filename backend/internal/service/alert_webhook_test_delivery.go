package service

import (
	"bytes"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log/slog"
	"net"
	"net/http"
	"net/url"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/config"
	"github.com/Wei-Shaw/sub2api/internal/model"
	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
	"github.com/Wei-Shaw/sub2api/internal/util/urlvalidator"
)

const alertResponsePreviewBytes = 4096

func ProvideAlertWebhookService(repo AlertWebhookRepository, cfg *config.Config) *AlertWebhookService {
	var policy config.URLAllowlistConfig
	if cfg != nil {
		policy = cfg.Security.URLAllowlist
	}
	// Resolve and validate the actual dial address. Internal HTTPS receivers must
	// also have been explicitly named in the deployment's private-host policy.
	transport := &http.Transport{TLSHandshakeTimeout: 5 * time.Second, IdleConnTimeout: 60 * time.Second}
	transport.DialContext = func(ctx context.Context, network, address string) (net.Conn, error) {
		host, _, err := net.SplitHostPort(address)
		if err != nil {
			return nil, err
		}
		if alertPrivateHostAllowed(policy, host) {
			return monitorDialer.DialContext(ctx, network, address)
		}
		return safeDialContext(ctx, network, address)
	}
	client := &http.Client{Timeout: 10 * time.Second, Transport: transport, CheckRedirect: alertTestRedirect}
	return &AlertWebhookService{repo: repo, client: client, policy: policy}
}

// A receiver may move within its own origin. Keep headers and payload inside
// the origin selected by the administrator across every redirect.
func alertTestRedirect(req *http.Request, via []*http.Request) error {
	first := via[0].URL
	if len(via) >= 10 || req.URL.User != nil || !strings.EqualFold(first.Scheme, req.URL.Scheme) || !strings.EqualFold(first.Host, req.URL.Host) {
		return http.ErrUseLastResponse
	}
	return nil
}

func alertPrivateHostAllowed(policy config.URLAllowlistConfig, host string) bool {
	if !policy.Enabled || !policy.AllowPrivateHosts {
		return false
	}
	for _, name := range policy.UpstreamHosts {
		if strings.EqualFold(strings.TrimSpace(name), host) {
			return true
		}
	}
	return false
}

func (s *AlertWebhookService) TestChannel(ctx context.Context, id int64) error {
	ch, err := s.repo.GetChannelByID(ctx, id)
	if errors.Is(err, sql.ErrNoRows) || (err == nil && ch == nil) {
		return infraerrors.BadRequest("", "channel not found")
	}
	if err != nil {
		return err
	}
	text := "[omnixai] Webhook test message — " + time.Now().UTC().Format(time.RFC3339)
	var data any
	switch ch.Type {
	case "feishu":
		data = map[string]any{"msg_type": "text", "content": map[string]string{"text": text}}
	case "dingtalk", "wecom":
		data = map[string]any{"msgtype": "text", "text": map[string]string{"content": text}}
	default:
		data = map[string]string{"text": text}
	}
	payload, err := json.Marshal(data)
	if err != nil {
		return err
	}
	record := model.AlertDeliveryLog{ChannelID: id, PayloadJSON: string(payload), Status: "success"}
	start := time.Now()
	err = s.sendAlertTest(ctx, ch, payload, &record)
	elapsed := int(time.Since(start).Milliseconds())
	record.ElapsedMS = &elapsed
	if err != nil {
		record.Status = "failed"
		msg := err.Error()
		record.ErrorMsg = &msg
	}
	logCtx, cancel := context.WithTimeout(context.WithoutCancel(ctx), 2*time.Second)
	defer cancel()
	if persistErr := s.repo.CreateDeliveryLog(logCtx, &record); persistErr != nil {
		slog.Warn("Unable to record webhook test delivery", "channel_id", id)
	}
	if err != nil {
		return infraerrors.BadRequest("", err.Error())
	}
	return nil
}

func (s *AlertWebhookService) sendAlertTest(ctx context.Context, ch *model.AlertWebhookChannel, payload []byte, record *model.AlertDeliveryLog) error {
	target, err := url.Parse(strings.TrimSpace(ch.URL))
	if err != nil || target.User != nil || target.Fragment != "" {
		return errors.New("invalid webhook URL")
	}
	private := alertPrivateHostAllowed(s.policy, target.Hostname())
	_, err = urlvalidator.ValidateHTTPURL(target.String(), !s.policy.Enabled && s.policy.AllowInsecureHTTP, urlvalidator.ValidationOptions{AllowPrivate: private})
	if err != nil {
		return errors.New("webhook URL is not allowed")
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, target.String(), bytes.NewReader(payload))
	if err != nil {
		return errors.New("invalid webhook URL")
	}
	req.Header.Set("Content-Type", "application/json")
	for k, v := range ch.HeadersJSON {
		req.Header.Set(k, v)
	}
	resp, err := s.client.Do(req)
	if err != nil {
		if errors.Is(err, context.DeadlineExceeded) {
			return errors.New("webhook delivery timed out")
		}
		return errors.New("webhook delivery failed")
	}
	defer resp.Body.Close()
	record.HTTPStatus = &resp.StatusCode
	raw, err := io.ReadAll(io.LimitReader(resp.Body, alertResponsePreviewBytes+1))
	if err != nil {
		return errors.New("unable to read webhook response")
	}
	preview := alertResponsePreview(raw, ch, target)
	record.ResponseBody = &preview
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return fmt.Errorf("HTTP %d", resp.StatusCode)
	}
	return nil
}

// Keep normal receiver responses byte-for-byte when they fit PostgreSQL text.
// If a receiver echoes a configured credential, withhold the whole excerpt.
func alertResponsePreview(raw []byte, channel *model.AlertWebhookChannel, target *url.URL) string {
	truncated := len(raw) > alertResponsePreviewBytes
	if truncated {
		raw = raw[:alertResponsePreviewBytes]
	}
	body := string(raw)
	containsValue := func(value string) bool {
		if value == "" {
			return false
		}
		if strings.Contains(body, value) {
			return true
		}
		if truncated {
			for size := min(len(value)-1, len(body)); size > 0; size-- {
				if strings.HasSuffix(body, value[:size]) {
					return true
				}
			}
		}
		return false
	}
	for key, value := range channel.HeadersJSON {
		if alertCredentialField(key) {
			_, token, _ := strings.Cut(value, " ")
			if containsValue(value) || containsValue(token) {
				return "[redacted]"
			}
		}
	}
	for key, values := range target.Query() {
		if alertCredentialField(key) {
			for _, value := range values {
				if containsValue(value) || containsValue(url.QueryEscape(value)) {
					return "[redacted]"
				}
			}
		}
	}
	return strings.ToValidUTF8(strings.ReplaceAll(body, "\x00", ""), "")
}

func alertCredentialField(name string) bool {
	name = strings.ToLower(name)
	for _, marker := range []string{"auth", "token", "secret", "key", "cookie", "sig", "password"} {
		if strings.Contains(name, marker) {
			return true
		}
	}
	return false
}
