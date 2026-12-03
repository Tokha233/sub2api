package service

import (
	"context"
	"errors"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/model"
	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
)

type vendorPolicyReader interface {
	GetVendorSelfServicePolicy(context.Context, int64) (*model.VendorSelfServicePolicy, error)
}

func (s *VendorService) GetVendorSelfServicePolicy(ctx context.Context, id int64) (*model.VendorSelfServicePolicy, error) {
	reader, ok := s.repo.(vendorPolicyReader)
	if !ok {
		return nil, errors.New("vendor policies unavailable")
	}
	return reader.GetVendorSelfServicePolicy(ctx, id)
}

type vendorPolicyWriter interface {
	UpdateVendorSelfServicePolicy(context.Context, int64, *model.VendorSelfServicePolicy, map[string]bool) (*model.VendorSelfServicePolicy, error)
}

func (s *VendorService) UpdateVendorSelfServicePolicy(ctx context.Context, id int64, policy *model.VendorSelfServicePolicy, supplied map[string]bool) (*model.VendorSelfServicePolicy, error) {
	if _, err := s.GetVendorSelfServicePolicy(ctx, id); err != nil {
		return nil, err
	}
	if policy.MaxAccounts < 0 || policy.MaxProxies < 0 || policy.MaxGroups < 0 || policy.MaxPolicyTemplates < 0 ||
		policy.MaxCCTemplates < 0 || policy.MaxPendingAccounts < 0 || policy.MaxPriority < 0 ||
		policy.MaxBulkImport < 1 || policy.MaxConcurrencyPerAccount < 1 {
		return nil, infraerrors.BadRequest("", "Invalid vendor self-service limits")
	}
	writer, ok := s.repo.(vendorPolicyWriter)
	if !ok {
		return nil, errors.New("vendor policies unavailable")
	}
	policy.AllowedPlatforms = normalizeVendorPolicyList(policy.AllowedPlatforms)
	policy.AllowedAccountTypes = normalizeVendorPolicyList(policy.AllowedAccountTypes)
	return writer.UpdateVendorSelfServicePolicy(ctx, id, policy, supplied)
}

func normalizeVendorPolicyList(values []string) []string {
	for i, value := range values {
		values[i] = strings.ToLower(value)
	}
	return normalizeStringSet(values)
}
