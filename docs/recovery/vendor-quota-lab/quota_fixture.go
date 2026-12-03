// Fixed billing responses for the private, zero-NIC guest. No request headers or bodies are recorded.
package main

import (
	"crypto/tls"
	"encoding/json"
	"fmt"
	"net"
	"net/http"
	"os"
	"sync"
	"time"
)

var quotaSamples = struct {
	sync.Mutex
	mode  string
	calls map[string]int
}{mode: "normal", calls: map[string]int{}}

func startQuotaFixture(cfg *tls.Config) error {
	if _, err := os.Stat("/cases/vreference.elf"); err != nil {
		return err
	}
	interfaces, err := net.Interfaces()
	if err != nil {
		return err
	}
	for _, dev := range interfaces {
		if dev.Flags&net.FlagLoopback == 0 {
			return fmt.Errorf("quota fixture requires loopback only")
		}
	}
	// The release embeds a fixed billing hostname. This mapping exists only in the RAM guest.
	hosts, err := os.OpenFile("/etc/hosts", os.O_WRONLY|os.O_APPEND, 0)
	if err != nil {
		return err
	}
	_, err = fmt.Fprintln(hosts, "127.0.0.1 chatgpt.com")
	closeErr := hosts.Close()
	if err != nil {
		return err
	}
	if closeErr != nil {
		return closeErr
	}
	ln, err := net.Listen("tcp4", "127.0.0.1:443")
	if err != nil {
		return err
	}
	go http.Serve(tls.NewListener(ln, cfg), http.HandlerFunc(serveQuotaSample))
	return nil
}

func serveQuotaSample(w http.ResponseWriter, r *http.Request) {
	quotaSamples.Lock()
	defer quotaSamples.Unlock()
	path := r.URL.RequestURI()
	quotaSamples.calls[r.Method+" "+path]++
	if r.Method != "GET" {
		w.WriteHeader(405)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	var body string
	switch r.URL.Path {
	case "/backend-api/wham/usage":
		if quotaSamples.mode == "unavailable" {
			w.WriteHeader(503)
			body = `{"error":"fixture unavailable"}`
			break
		}
		body = `{"plan_type":"plus","rate_limit":{"allowed":true,"primary_window":{"used_percent":37.5,"limit_window_seconds":18000,"reset_after_seconds":3600,"reset_at":1924992000}},"credits":{"has_credits":true,"unlimited":false,"balance":"17.625"},"rate_limit_reset_credits":{"available_count":0}}`
		if quotaSamples.mode == "partial" {
			body = `{"plan_type":"plus","credits":{"has_credits":true,"unlimited":false,"balance":"9.875"},"rate_limit_reset_credits":{"available_count":2}}`
		}
		if quotaSamples.mode == "detailed" {
			body = `{"plan_type":"plus","credits":{"has_credits":true,"balance":"42.125"},"rate_limit_reset_credits":{"available_count":1}}`
		}
		if quotaSamples.mode == "omitted-count" {
			body = `{"plan_type":"plus","rate_limit_reset_credits":{}}`
		}
		if quotaSamples.mode == "invalid-payload" {
			body = `[]`
		}
		if quotaSamples.mode == "unknown" {
			body = `{"plan_type":"plus","rate_limit_reset_credits":{"available_count":0}}`
		}
	case "/backend-api/wham/rate-limit-reset-credits":
		if quotaSamples.mode == "partial" {
			w.WriteHeader(503)
			body = `{"error":"fixture detail unavailable"}`
			break
		}
		body = `{"available_count":0,"credits":[]}`
		if quotaSamples.mode == "detailed" {
			body = `{"available_count":1,"credits":[{"id":"local-receipt","expires_at":"2030-01-01T00:00:00Z"}]}`
		}
	case "/v1/billing":
		day := time.Now().UTC().Truncate(24 * time.Hour)
		stamp := func(days int) string { return day.AddDate(0, 0, days).Format(time.RFC3339) }
		if r.URL.Query().Get("format") == "credits" {
			body = fmt.Sprintf(`{"config":{"currentPeriod":{"type":"WEEKLY","start":"%s","end":"%s"},"creditUsagePercent":31.25}}`, stamp(-6), stamp(1))
		} else {
			body = fmt.Sprintf(`{"config":{"billingPeriodStart":"%s","billingPeriodEnd":"%s","monthlyLimit":{"val":25000}}}`, stamp(-27), stamp(3))
		}
	case "/v1/models":
		body = `{"object":"list","data":[]}`
	default:
		w.WriteHeader(404)
		body = `{"error":"no such fixture"}`
	}
	_, _ = fmt.Fprint(w, body)
}

func quotaFixtureRPC(q Request, r *Reply) error {
	quotaSamples.Lock()
	defer quotaSamples.Unlock()
	switch q.Action {
	case "quota-sample":
		switch q.Payload {
		case "normal", "partial", "unavailable", "unknown", "detailed", "omitted-count", "invalid-payload":
			quotaSamples.mode = q.Payload
			quotaSamples.calls = map[string]int{}
		default:
			return fmt.Errorf("invalid quota sample")
		}
	case "quota-sample-receipt":
		data, err := json.Marshal(quotaSamples.calls)
		if err != nil {
			return err
		}
		r.Text = string(data)
	}
	return nil
}
