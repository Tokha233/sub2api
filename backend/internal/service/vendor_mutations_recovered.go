package service

import (
	"context"
	"fmt"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"golang.org/x/crypto/bcrypt"
)

func (s *VendorService) CreateVendor(ctx context.Context, req *CreateVendorRequest) (*model.Vendor, error) {
	if strings.TrimSpace(req.Username) == "" {
		return nil, fmt.Errorf("username is required")
	}
	if len(req.Password) < 8 {
		return nil, fmt.Errorf("password must be at least 8 characters")
	}
	email, err := normalizeVendorEmail(req.Email)
	if err != nil {
		return nil, err
	}
	status := req.Status
	if status == "" {
		status = "active"
	}
	status, err = normalizeVendorStatus(status)
	if err != nil {
		return nil, err
	}
	existing, err := s.repo.GetByEmail(ctx, email)
	if err != nil {
		return nil, err
	}
	if existing != nil {
		return nil, ErrVendorEmailExists
	}
	hash, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		return nil, fmt.Errorf("hash password: %w", err)
	}
	vendor := &model.Vendor{Username: strings.TrimSpace(req.Username), Email: email, Status: status, PasswordHash: string(hash),
		PolicyTemplateIDs: normalizeVendorIDs(req.PolicyTemplateIDs), CCTemplateIDs: normalizeVendorIDs(req.CCTemplateIDs), GroupIDs: normalizeVendorIDs(req.GroupIDs)}
	if err := s.repo.Create(ctx, vendor); err != nil {
		return nil, err
	}
	if repo, ok := s.repo.(VendorGrantRepository); ok {
		if err := repo.SetVendorGrants(ctx, vendor.ID, grantsFromVendor(vendor)); err != nil {
			return nil, err
		}
	}
	return vendor, nil
}

func (s *VendorService) UpdateVendor(ctx context.Context, id int64, req *UpdateVendorRequest) (*model.Vendor, error) {
	vendor, err := s.repo.GetByID(ctx, id)
	if err != nil {
		return nil, err
	}
	if vendor == nil {
		return nil, fmt.Errorf("vendor not found")
	}
	if req.Username != nil {
		vendor.Username = *req.Username
	}
	if req.Email != nil {
		email, err := normalizeVendorEmail(*req.Email)
		if err != nil {
			return nil, err
		}
		existing, err := s.repo.GetByEmail(ctx, email)
		if err != nil {
			return nil, err
		}
		if existing != nil && existing.ID != id {
			return nil, ErrVendorEmailExists
		}
		vendor.Email = email
	}
	if req.Status != nil {
		status, err := normalizeVendorStatus(*req.Status)
		if err != nil {
			return nil, err
		}
		vendor.Status = status
	}
	if req.PolicyTemplateIDs != nil {
		vendor.PolicyTemplateIDs = normalizeVendorIDs(req.PolicyTemplateIDs)
	}
	if req.CCTemplateIDs != nil {
		vendor.CCTemplateIDs = normalizeVendorIDs(req.CCTemplateIDs)
	}
	if req.GroupIDs != nil {
		vendor.GroupIDs = normalizeVendorIDs(req.GroupIDs)
	}
	update := s.repo.Update
	if profiles, ok := s.repo.(interface {
		UpdateVendorProfile(context.Context, *model.Vendor) error
	}); ok {
		update = profiles.UpdateVendorProfile
	}
	if err := update(ctx, vendor); err != nil {
		return nil, err
	}
	if req.ProxyIDs != nil {
		vendor.ProxyIDs = normalizeVendorIDs(*req.ProxyIDs)
		if err := s.AssignProxies(ctx, id, vendor.ProxyIDs); err != nil {
			return nil, err
		}
	}
	if repo, ok := s.repo.(VendorGrantRepository); ok && vendorGrantsWereSupplied(req) {
		if err := repo.SetVendorGrants(ctx, id, grantsFromVendor(vendor)); err != nil {
			return nil, err
		}
	}
	return vendor, nil
}

func vendorGrantsWereSupplied(req *UpdateVendorRequest) bool {
	return req.PolicyTemplateIDs != nil || req.CCTemplateIDs != nil || req.GroupIDs != nil || req.ProxyIDs != nil
}

func (s *VendorService) DeleteVendor(ctx context.Context, id int64) error {
	return s.repo.Delete(ctx, id)
}

type vendorProxyReplacer interface {
	ReplaceVendorProxies(context.Context, int64, []int64) error
}

func (s *VendorService) AssignProxies(ctx context.Context, id int64, ids []int64) error {
	if repo, ok := s.repo.(vendorProxyReplacer); ok {
		return repo.ReplaceVendorProxies(ctx, id, ids)
	}
	existing, err := s.repo.GetVendorProxies(ctx, id)
	if err != nil {
		return err
	}
	current := make(map[int64]struct{}, len(existing))
	for _, v := range existing {
		current[v] = struct{}{}
	}
	desired := make(map[int64]struct{}, len(ids))
	for _, v := range ids {
		desired[v] = struct{}{}
	}
	for v := range current {
		if _, ok := desired[v]; !ok {
			if err := s.repo.UnassignProxy(ctx, id, v); err != nil {
				return err
			}
		}
	}
	for v := range desired {
		if _, ok := current[v]; !ok {
			if err := s.repo.AssignProxy(ctx, id, v); err != nil {
				return err
			}
		}
	}
	return nil
}
