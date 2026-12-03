package service

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"

	"golang.org/x/crypto/bcrypt"
)

var (
	ErrVendorCurrentPassword = errors.New("Current password is invalid")
	ErrVendorNotFound        = errors.New("vendor not found")
)

type vendorPasswordStore interface {
	StoreVendorPasswordHash(ctx context.Context, vendorID int64, hash string, expectedHash *string) error
}

func (s *VendorService) SetPassword(ctx context.Context, id int64, password string) error {
	return s.changeVendorPassword(ctx, id, password, nil)
}

func (s *VendorService) ResetPassword(ctx context.Context, id int64) (string, error) {
	var raw [16]byte
	if _, err := rand.Read(raw[:]); err != nil {
		return "", fmt.Errorf("generate password: %w", err)
	}
	password := hex.EncodeToString(raw[:])
	if err := s.SetPassword(ctx, id, password); err != nil {
		return "", err
	}
	return password, nil
}

func (s *VendorService) ChangeOwnPassword(ctx context.Context, id int64, currentPassword, newPassword string) error {
	return s.changeVendorPassword(ctx, id, newPassword, &currentPassword)
}

func (s *VendorService) changeVendorPassword(ctx context.Context, id int64, password string, current *string) error {
	if len(password) < 8 {
		return errors.New("password must be at least 8 characters")
	}
	v, err := s.repo.GetByID(ctx, id)
	if err != nil {
		return err
	}
	if v == nil {
		return ErrVendorNotFound
	}
	var expectedHash *string
	if current != nil {
		if bcrypt.CompareHashAndPassword([]byte(v.PasswordHash), []byte(*current)) != nil {
			return ErrVendorCurrentPassword
		}
		expectedHash = &v.PasswordHash
	}
	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		if current == nil {
			return fmt.Errorf("hash password: %w", err)
		}
		return err
	}
	store, ok := s.repo.(vendorPasswordStore)
	if !ok {
		return errors.New("vendor password storage is unavailable")
	}
	return store.StoreVendorPasswordHash(ctx, id, string(hash), expectedHash)
}
