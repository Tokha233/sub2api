package service

import (
	"context"
	"errors"
	"fmt"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

var ErrPolicyTemplateNotFound = errors.New("policy template not found")

type PolicyTemplateRepository interface {
	VendorTemplateRepository
	List(context.Context) ([]*model.PolicyTemplate, error)
	GetByID(context.Context, int64) (*model.PolicyTemplate, error)
	Create(context.Context, *model.PolicyTemplate) error
	Edit(context.Context, int64, func(*model.PolicyTemplate) error) (*model.PolicyTemplate, error)
	SetDefault(context.Context, int64) (*model.PolicyTemplate, error)
	Delete(context.Context, int64) error
}

type PolicyTemplateService struct{ repo PolicyTemplateRepository }

func NewPolicyTemplateService(repo PolicyTemplateRepository) *PolicyTemplateService {
	return &PolicyTemplateService{repo: repo}
}

func defaultTemplatePolicy() model.PolicyTemplatePolicy {
	return model.PolicyTemplatePolicy{AccountType: "max", Weight: 10, MaxRPM: 60, MaxTPM: 8000000,
		MaxConcurrent: 5, MaxSessions: 10, SessionTTLSeconds: 3600, CooldownSeconds: 60, MaxRetries: 2}
}

func applyLegacyLimits(p *model.PolicyTemplatePolicy, rpm *int, tpm *int64, concurrent, sessions *int) {
	if rpm != nil {
		p.MaxRPM = max(0, *rpm)
	}
	if tpm != nil {
		p.MaxTPM = max(0, *tpm)
	}
	if concurrent != nil {
		p.MaxConcurrent = max(0, *concurrent)
	}
	if sessions != nil {
		p.MaxSessions = max(0, *sessions)
	}
}

func exposeTemplate(t *model.PolicyTemplate) {
	p := &t.Policy
	// Records predating the JSON contract store their limits in scalar columns.
	if p.AccountType == "" {
		*p = defaultTemplatePolicy()
		applyLegacyLimits(p, t.BaseRPM, t.BaseTPM, t.Concurrency, t.MaxSessions)
	}
	t.BaseRPM = &p.MaxRPM
	t.BaseTPM = &p.MaxTPM
	t.Concurrency = &p.MaxConcurrent
	t.MaxSessions = &p.MaxSessions
	if t.Type == "" {
		t.Type = "custom"
	}
	if t.GroupIDs == nil {
		t.GroupIDs = []int64{}
	}
	defaults := map[string]any{"accountSwitchCacheCredit": false, "maxCreditTokens": nil, "maxCreditsPerSwitch": 1, "minCacheCreationTokens": 10000}
	billing, ok := t.AccountOptions["billing"]
	switch stored := billing.(type) {
	case map[string]any:
		billing = mergeMap(defaults, stored)
	default:
		if !ok {
			billing = defaults
		}
	}
	t.AccountOptions = map[string]any{"billing": billing}
}

func validateTemplatePolicy(p model.PolicyTemplatePolicy) error {
	switch p.AccountType {
	case "max", "team", "enterprise", "pro":
	default:
		return fmt.Errorf("invalid account_type: %s", p.AccountType)
	}
	if p.Weight < 0 || p.MaxRPM < 0 || p.MaxTPM < 0 || p.MaxConcurrent < 0 || p.MaxSessions < 0 || p.SessionTTLSeconds < 0 || p.CooldownSeconds < 0 || p.MaxRetries < 0 || p.MaxDailyReq < 0 || p.MaxDailyTok < 0 || p.MaxDailyCost < 0 {
		return errors.New("policy limits must be non-negative")
	}
	return nil
}

func (s *PolicyTemplateService) List(ctx context.Context) ([]*model.PolicyTemplate, error) {
	items, err := s.repo.List(ctx)
	for _, item := range items {
		exposeTemplate(item)
	}
	return items, err
}

func (s *PolicyTemplateService) GetByID(ctx context.Context, id int64) (*model.PolicyTemplate, error) {
	t, err := s.repo.GetByID(ctx, id)
	if err == nil {
		exposeTemplate(t)
	}
	return t, err
}

func (s *PolicyTemplateService) Create(ctx context.Context, in CreatePolicyTemplateRequest) (*model.PolicyTemplate, error) {
	t, err := newPolicyTemplate(in)
	if err != nil {
		return nil, err
	}
	if err := s.repo.Create(ctx, t); err != nil {
		return nil, err
	}
	return t, nil
}

func newPolicyTemplate(in CreatePolicyTemplateRequest) (*model.PolicyTemplate, error) {
	t := &model.PolicyTemplate{Name: strings.TrimSpace(in.Name), Type: in.Type, Description: in.Description, GroupIDs: in.GroupIDs, IsDefault: in.IsDefault, Policy: in.Policy}
	if t.Name == "" {
		return nil, errors.New("name is required")
	}
	t.AccountOptions = in.AccountOptions
	if t.Policy == (model.PolicyTemplatePolicy{}) {
		t.Policy = defaultTemplatePolicy()
	}
	if t.Policy.AccountType == "" {
		t.Policy.AccountType = "max"
	}
	applyLegacyLimits(&t.Policy, in.BaseRPM, in.BaseTPM, in.Concurrency, in.MaxSessions)
	if err := validateTemplatePolicy(t.Policy); err != nil {
		return nil, err
	}
	exposeTemplate(t)
	return t, nil
}

func (s *PolicyTemplateService) Update(ctx context.Context, id int64, in UpdatePolicyTemplateRequest) (*model.PolicyTemplate, error) {
	return s.repo.Edit(ctx, id, func(t *model.PolicyTemplate) error { return updatePolicyTemplate(t, in) })
}

func updatePolicyTemplate(t *model.PolicyTemplate, in UpdatePolicyTemplateRequest) error {
	exposeTemplate(t)
	if in.Name != nil {
		t.Name = strings.TrimSpace(*in.Name)
		if t.Name == "" {
			return errors.New("name is required")
		}
	}
	if in.AccountOptions != nil {
		if value, ok := (*in.AccountOptions)["billing"]; ok {
			old, oldMap := t.AccountOptions["billing"].(map[string]any)
			patch, newMap := value.(map[string]any)
			if oldMap && newMap {
				value = mergeMap(old, patch)
			}
			t.AccountOptions["billing"] = value
		}
	}
	if in.Type != nil {
		t.Type = *in.Type
	}
	if in.Description != nil {
		t.Description = in.Description
	}
	if in.GroupIDs != nil {
		t.GroupIDs = *in.GroupIDs
	}
	if in.IsDefault != nil {
		t.IsDefault = *in.IsDefault
	}
	if in.Policy != nil {
		t.Policy = *in.Policy
		if t.Policy.AccountType == "" {
			t.Policy.AccountType = "max"
		}
	}
	applyLegacyLimits(&t.Policy, in.BaseRPM, in.BaseTPM, in.Concurrency, in.MaxSessions)
	if err := validateTemplatePolicy(t.Policy); err != nil {
		return err
	}
	exposeTemplate(t)
	return nil
}

func (s *PolicyTemplateService) SetDefault(ctx context.Context, id int64) (*model.PolicyTemplate, error) {
	t, err := s.repo.SetDefault(ctx, id)
	if err == nil {
		exposeTemplate(t)
	}
	return t, err
}

func (s *PolicyTemplateService) Delete(ctx context.Context, id int64) error {
	return s.repo.Delete(ctx, id)
}
