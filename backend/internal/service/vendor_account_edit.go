package service

import (
	"context"
	"fmt"

	"github.com/Wei-Shaw/sub2api/internal/model"
	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
)

// Nil fields preserve the stored value. Empty groups replace all bindings.
type VendorAccountEditInput struct {
	Name               *string        `json:"name"`
	Notes              *string        `json:"notes"`
	Concurrency        *int           `json:"concurrency"`
	Priority           *int           `json:"priority"`
	ProxyID            *int64         `json:"proxy_id"`
	CCTemplateID       *int64         `json:"cc_template_id"`
	GroupIDs           []int64        `json:"group_ids"`
	RateMultiplier     *float64       `json:"rate_multiplier"`
	LoadFactor         *int           `json:"load_factor"`
	ExpiresAt          *int64         `json:"expires_at"`
	AutoPauseOnExpired *bool          `json:"auto_pause_on_expired"`
	CredentialSettings map[string]any `json:"credential_settings"`
	Extra              map[string]any `json:"extra"`
	ProbeEnabled       *bool          `json:"upstream_billing_probe_enabled"`
	RateSyncEnabled    *bool          `json:"upstream_billing_rate_sync_enabled"`
}

type VendorInventoryEditor interface {
	UpdateVendorInventoryAccount(context.Context, int64, int64, *VendorAccountEditInput) (*model.VendorManagedAccount, error)
}

func (in *VendorAccountEditInput) Validate(policy *model.VendorSelfServicePolicy) error {
	if (in.Concurrency != nil && (*in.Concurrency < 0 || *in.Concurrency > policy.MaxConcurrencyPerAccount)) ||
		(in.Priority != nil && (*in.Priority < 0 || *in.Priority > policy.MaxPriority)) {
		return infraerrors.BadRequest("", "Vendor policy limit exceeded")
	}
	if err := validateVendorAccountNumbers(in.RateMultiplier, in.LoadFactor, in.ExpiresAt); err != nil {
		return err
	}
	if err := validateVendorAccountExtra(in.Extra); err != nil {
		return err
	}
	for key := range in.CredentialSettings {
		if !publicVendorCredentialField(key) {
			return infraerrors.BadRequest("VENDOR_CREDENTIAL_SETTINGS_FORBIDDEN", fmt.Sprintf("credential setting %q cannot be edited by a supplier", key))
		}
	}
	if len(in.CredentialSettings) > 0 && !policy.CanUpdateCredentials {
		return infraerrors.Forbidden("", "This operation is not enabled for the vendor")
	}
	if (in.ProbeEnabled != nil && *in.ProbeEnabled) || (in.RateSyncEnabled != nil && *in.RateSyncEnabled) {
		return infraerrors.New(501, "", "Supplier activation of upstream billing synchronization is unavailable")
	}
	return nil
}
