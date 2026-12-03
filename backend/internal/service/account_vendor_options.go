package service

import (
	"context"
	"errors"
	"strings"
	"unicode/utf8"

	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
)

type AccountVendorLister interface {
	ListAccountVendors(context.Context, bool) ([]AccountVendorOption, error)
}

func (s *adminServiceImpl) ListAccountVendors(ctx context.Context, includeInactive bool) ([]AccountVendorOption, error) {
	repo, ok := s.accountRepo.(AccountVendorLister)
	if !ok {
		return nil, errors.New("account vendor directory unavailable")
	}
	return repo.ListAccountVendors(ctx, includeInactive)
}

var (
	ErrAccountVendorAlreadyExists = infraerrors.Conflict("ACCOUNT_VENDOR_ALREADY_EXISTS", "vendor username or email already exists")
	ErrAccountVendorNotFound      = infraerrors.NotFound("ACCOUNT_VENDOR_NOT_FOUND", "account vendor not found or inactive")
)

type AccountVendorManager interface {
	CreateAccountVendor(ctx context.Context, username, email string) (*AccountVendorOption, error)
	SetAccountVendor(ctx context.Context, accountID, vendorID int64) error
	ClearAccountVendor(ctx context.Context, accountID int64) error
}

func (s *adminServiceImpl) accountVendorManager() (AccountVendorManager, error) {
	repo, ok := s.accountRepo.(AccountVendorManager)
	if !ok {
		return nil, errors.New("account vendor management unavailable")
	}
	return repo, nil
}

func (s *adminServiceImpl) CreateAccountVendor(ctx context.Context, username, email string) (*AccountVendorOption, error) {
	username = strings.TrimSpace(username)
	email, err := normalizeVendorEmail(email)
	if err != nil || username == "" || utf8.RuneCountInString(username) > 255 || utf8.RuneCountInString(email) > 255 {
		return nil, infraerrors.BadRequest("ACCOUNT_VENDOR_INVALID_INPUT", "vendor username and a valid email are required")
	}
	repo, err := s.accountVendorManager()
	if err != nil {
		return nil, err
	}
	return repo.CreateAccountVendor(ctx, username, email)
}

func (s *adminServiceImpl) SetAccountVendor(ctx context.Context, accountID, vendorID int64) error {
	repo, err := s.accountVendorManager()
	if err != nil {
		return err
	}
	return repo.SetAccountVendor(ctx, accountID, vendorID)
}

func (s *adminServiceImpl) ClearAccountVendor(ctx context.Context, accountID int64) error {
	repo, err := s.accountVendorManager()
	if err != nil {
		return err
	}
	return repo.ClearAccountVendor(ctx, accountID)
}
