package service

import (
	"context"
	"fmt"
	"math"
	"slices"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
)

type VendorAccountCreateInput struct {
	Name                 string         `json:"name" binding:"required"`
	Platform             string         `json:"platform" binding:"required"`
	Type                 string         `json:"type" binding:"required"`
	Credentials          map[string]any `json:"credentials" binding:"required"`
	Extra                map[string]any `json:"extra"`
	Notes                string         `json:"notes"`
	ProxyID              *int64         `json:"proxy_id"`
	GroupIDs             []int64        `json:"group_ids"`
	PolicyTemplateID     *int64         `json:"policy_template_id"`
	CCTemplateID         *int64         `json:"cc_template_id"`
	Concurrency          int            `json:"concurrency"`
	Priority             int            `json:"priority"`
	RateMultiplier       *float64       `json:"rate_multiplier"`
	LoadFactor           *int           `json:"load_factor"`
	ExpiresAt            *int64         `json:"expires_at"`
	AutoPauseOnExpired   *bool          `json:"auto_pause_on_expired"`
	OverwriteExisting    bool           `json:"overwrite_existing"`
	ReplaceOutboundProxy bool           `json:"replace_outbound_proxy"`
}

type VendorInventoryCreator interface {
	CreateVendorInventoryAccount(context.Context, int64, *VendorAccountCreateInput) (*model.VendorManagedAccount, error)
}

// PrepareAccount applies the policy snapshot held by the write transaction.
func (in *VendorAccountCreateInput) PrepareAccount(policy *model.VendorSelfServicePolicy) (*Account, error) {
	if !policy.CanCreateAccounts {
		return nil, infraerrors.Forbidden("", "This operation is not enabled for the vendor")
	}
	platform := strings.ToLower(strings.TrimSpace(in.Platform))
	kind := strings.ToLower(strings.TrimSpace(in.Type))
	if !slices.Contains(policy.AllowedPlatforms, platform) {
		return nil, infraerrors.Forbidden("", "The selected platform is not allowed")
	}
	if !slices.Contains(policy.AllowedAccountTypes, kind) {
		return nil, infraerrors.Forbidden("", "The selected account type is not allowed")
	}
	if kind != AccountTypeAPIKey {
		return nil, infraerrors.New(501, "", "Vendor creation for this account type is unavailable")
	}
	if in.Concurrency < 0 || in.Priority < 0 {
		return nil, infraerrors.BadRequest("", "Vendor policy limit exceeded")
	}
	if err := validateVendorAccountNumbers(in.RateMultiplier, in.LoadFactor, in.ExpiresAt); err != nil {
		return nil, err
	}
	for key := range in.Credentials {
		if key != "api_key" && !publicVendorCredentialField(key) {
			return nil, infraerrors.BadRequest("VENDOR_ACCOUNT_CREDENTIALS_INVALID", fmt.Sprintf("credential field %q is not supported for supplier accounts", key))
		}
	}
	if err := validateVendorAccountExtra(in.Extra); err != nil {
		return nil, err
	}
	extra := make(map[string]any, len(in.Extra))
	for key, v := range in.Extra {
		extra[key] = v
	}
	if _, set := extra["openai_long_context_billing_enabled"]; platform == PlatformOpenAI && !set {
		extra["openai_long_context_billing_enabled"] = false
	}
	a := &Account{Name: in.Name, Platform: platform, Type: kind, Credentials: in.Credentials, Extra: extra, ProxyID: in.ProxyID,
		Concurrency: min(in.Concurrency, policy.MaxConcurrencyPerAccount), Priority: min(in.Priority, policy.MaxPriority),
		RateMultiplier: in.RateMultiplier, Status: StatusActive, Schedulable: !policy.RequireAccountApproval, AutoPauseOnExpired: in.AutoPauseOnExpired == nil || *in.AutoPauseOnExpired,
		GroupIDs: normalizeVendorIDs(in.GroupIDs)}
	if strings.TrimSpace(a.Name) == "" || len(in.Credentials) == 0 {
		return nil, infraerrors.InternalServer("", "internal error")
	}
	if notes := strings.TrimSpace(in.Notes); notes != "" {
		a.Notes = &notes
	}
	if in.LoadFactor != nil && *in.LoadFactor > 0 {
		a.LoadFactor = in.LoadFactor
	}
	if in.ExpiresAt != nil && *in.ExpiresAt > 0 {
		t := time.Unix(*in.ExpiresAt, 0).UTC()
		a.ExpiresAt = &t
	}
	return a, nil
}

func validateVendorAccountNumbers(rate *float64, load *int, expires *int64) error {
	if v := rate; v != nil && (math.IsNaN(*v) || math.IsInf(*v, 0) || *v < 0 || *v > 1000000) {
		return infraerrors.BadRequest("VENDOR_ACCOUNT_RATE_MULTIPLIER_INVALID", "rate_multiplier must be finite and between 0 and 1000000")
	}
	if v := load; v != nil && (*v < 0 || *v > 10000) {
		return infraerrors.BadRequest("VENDOR_ACCOUNT_LOAD_FACTOR_INVALID", "load_factor must be between 0 and 10000")
	}
	if expires != nil && *expires < 0 {
		return infraerrors.BadRequest("VENDOR_ACCOUNT_EXPIRES_AT_INVALID", "expires_at must be zero or a positive Unix timestamp")
	}
	return nil
}

func publicVendorCredentialField(key string) bool {
	switch key {
	case "base_url", "api_base_urls", "api_protocol", "model_mapping", "compact_model_mapping",
		"project_id", "location", "aws_region", "vertex_model_locations", "zhipu_organization",
		"zhipu_project", "tier_id", "plan_type", "auth_mode", "openai_auth_mode", "openai_capabilities":
		return true
	}
	return false
}

func validateVendorAccountExtra(extra map[string]any) error {
	for key, v := range extra {
		switch key {
		case "base_rpm", "base_tpm", "max_sessions", "window_cost_limit", "window_cost_sticky_reserve", "rpm_sticky_buffer", "session_idle_timeout_minutes":
			if number, ok := v.(float64); v != nil && (!ok || math.IsNaN(number) || math.IsInf(number, 0) || number < 0) {
				return infraerrors.BadRequest("VENDOR_ACCOUNT_EXTRA_INVALID", fmt.Sprintf("extra field %q must be a finite non-negative number", key))
			}
		case "user_msg_queue_enabled", "openai_long_context_billing_enabled":
			if _, ok := v.(bool); v != nil && !ok {
				return infraerrors.BadRequest("VENDOR_ACCOUNT_EXTRA_INVALID", fmt.Sprintf("extra field %q must be a boolean", key))
			}
		case "user_msg_queue_mode", "anthropic_apikey_auth_scheme", "rpm_strategy":
			text, ok := v.(string)
			if v != nil && !ok {
				return infraerrors.BadRequest("VENDOR_ACCOUNT_EXTRA_INVALID", fmt.Sprintf("extra field %q must be a scalar value", key))
			}
			if key == "rpm_strategy" && v != nil && text != "tiered" && text != "sticky_exempt" {
				return infraerrors.BadRequest("VENDOR_ACCOUNT_EXTRA_INVALID", fmt.Sprintf("extra field %q has an unsupported value", key))
			}
		case "upstream_billing_probe_enabled", "upstream_billing_rate_sync_enabled":
			return infraerrors.BadRequest("VENDOR_ACCOUNT_EXTRA_FORBIDDEN", fmt.Sprintf("extra field %q is managed by the platform", key))
		default:
			return infraerrors.BadRequest("VENDOR_ACCOUNT_EXTRA_INVALID", fmt.Sprintf("extra field %q is not supported for supplier accounts", key))
		}
	}
	return nil
}
