package service

import (
	"context"

	"github.com/Wei-Shaw/sub2api/internal/model"
	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
)

type VendorTemplate struct {
	Template *model.PolicyTemplate
	Owned    bool
}

type VendorTemplateLimits struct {
	Priority    int
	Concurrency int
}

type VendorTemplateRepository interface {
	VendorTemplates(context.Context, int64) ([]VendorTemplate, error)
	CheckVendorTemplateWrite(context.Context, int64, int64) error
	SaveVendorTemplate(context.Context, int64, int64, []int64, func(*model.PolicyTemplate, VendorTemplateLimits) error) (*model.PolicyTemplate, error)
	DeleteVendorTemplate(context.Context, int64, int64) error
}

var ErrTemplateGroupUnavailable = infraerrors.Forbidden("", "The selected resource is not assigned to the vendor")

func (s *PolicyTemplateService) VendorTemplates(ctx context.Context, vendorID int64) ([]VendorTemplate, error) {
	rows, err := s.repo.VendorTemplates(ctx, vendorID)
	for _, row := range rows {
		exposeTemplate(row.Template)
	}
	return rows, err
}

func (s *PolicyTemplateService) CheckVendorTemplateWrite(ctx context.Context, vendorID, id int64) error {
	return s.repo.CheckVendorTemplateWrite(ctx, vendorID, id)
}

func applyVendorTemplateLimits(t *model.PolicyTemplate, limits VendorTemplateLimits) {
	t.Policy.Weight = min(t.Policy.Weight, limits.Priority)
	t.Policy.MaxConcurrent = min(t.Policy.MaxConcurrent, limits.Concurrency)
	exposeTemplate(t)
}

func (s *PolicyTemplateService) CreateVendorTemplate(ctx context.Context, vendorID int64, in CreatePolicyTemplateRequest) (*model.PolicyTemplate, error) {
	in.IsDefault = false
	in.Type = "vendor"
	return s.repo.SaveVendorTemplate(ctx, vendorID, 0, in.GroupIDs, func(t *model.PolicyTemplate, limits VendorTemplateLimits) error {
		candidate, err := newPolicyTemplate(in)
		if err != nil {
			return err
		}
		*t = *candidate
		applyVendorTemplateLimits(t, limits)
		return nil
	})
}

func (s *PolicyTemplateService) UpdateVendorTemplate(ctx context.Context, vendorID, id int64, in UpdatePolicyTemplateRequest) (*model.PolicyTemplate, error) {
	in.Type = nil
	in.IsDefault = nil
	var groups []int64
	if in.GroupIDs != nil {
		groups = *in.GroupIDs
	}
	return s.repo.SaveVendorTemplate(ctx, vendorID, id, groups, func(t *model.PolicyTemplate, limits VendorTemplateLimits) error {
		if err := updatePolicyTemplate(t, in); err != nil {
			return err
		}
		applyVendorTemplateLimits(t, limits)
		return nil
	})
}

func (s *PolicyTemplateService) DeleteVendorTemplate(ctx context.Context, vendorID, id int64) error {
	return s.repo.DeleteVendorTemplate(ctx, vendorID, id)
}
