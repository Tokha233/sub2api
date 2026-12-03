package service

import (
	"context"
	"fmt"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"golang.org/x/crypto/bcrypt"
)

func (s *VendorService) AuthenticateVendor(ctx context.Context, email, password string) (*model.Vendor, error) {
	normalized, err := normalizeVendorEmail(email)
	if err != nil {
		return nil, fmt.Errorf("invalid email or password")
	}
	vendor, err := s.repo.GetByEmail(ctx, normalized)
	if err != nil {
		return nil, err
	}
	if vendor == nil {
		return nil, fmt.Errorf("invalid email or password")
	}
	if !strings.EqualFold(strings.TrimSpace(vendor.Status), "active") {
		return nil, fmt.Errorf("vendor account is not active")
	}
	if err := bcrypt.CompareHashAndPassword([]byte(vendor.PasswordHash), []byte(password)); err != nil {
		return nil, fmt.Errorf("invalid email or password")
	}
	return vendor, nil
}
