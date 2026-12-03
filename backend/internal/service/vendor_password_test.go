package service

import (
	"context"
	"encoding/hex"
	"errors"
	"testing"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/stretchr/testify/require"
	"golang.org/x/crypto/bcrypt"
)

type vendorPasswordFixture struct {
	VendorRepository
	vendor         model.Vendor
	concurrentHash string
	writeError     error
}

func (r *vendorPasswordFixture) GetByID(_ context.Context, id int64) (*model.Vendor, error) {
	if id != r.vendor.ID {
		return nil, nil
	}
	snapshot := r.vendor
	return &snapshot, nil
}

func (r *vendorPasswordFixture) StoreVendorPasswordHash(_ context.Context, id int64, hash string, expected *string) error {
	if r.writeError != nil {
		return r.writeError
	}
	if id != r.vendor.ID {
		return ErrVendorNotFound
	}
	if r.concurrentHash != "" {
		r.vendor.PasswordHash = r.concurrentHash
		r.concurrentHash = ""
	}
	if expected != nil && *expected != r.vendor.PasswordHash {
		return ErrVendorCurrentPassword
	}
	r.vendor.PasswordHash = hash
	return nil
}

func TestVendorPasswordOwnChangeKeepsInterveningUpdate(t *testing.T) {
	first, err := bcrypt.GenerateFromPassword([]byte("first unit fixture"), bcrypt.MinCost)
	require.NoError(t, err)
	newer, err := bcrypt.GenerateFromPassword([]byte("intervening unit fixture"), bcrypt.MinCost)
	require.NoError(t, err)
	r := &vendorPasswordFixture{vendor: model.Vendor{ID: 13, PasswordHash: string(first)}, concurrentHash: string(newer)}
	s := NewVendorService(r)
	require.ErrorIs(t, s.ChangeOwnPassword(context.Background(), 13, "first unit fixture", "proposed unit fixture"), ErrVendorCurrentPassword)
	require.Equal(t, string(newer), r.vendor.PasswordHash)
}

func TestVendorPasswordResetReturnsOnlyCommittedPassword(t *testing.T) {
	r := &vendorPasswordFixture{vendor: model.Vendor{ID: 12}, writeError: errors.New("store unavailable")}
	s := NewVendorService(r)
	p, err := s.ResetPassword(context.Background(), 12)
	require.ErrorIs(t, err, r.writeError)
	require.Empty(t, p)
	r.writeError = nil
	p, err = s.ResetPassword(context.Background(), 12)
	require.NoError(t, err)
	b, err := hex.DecodeString(p)
	require.NoError(t, err)
	require.Len(t, b, 16)
	require.NoError(t, bcrypt.CompareHashAndPassword([]byte(r.vendor.PasswordHash), []byte(p)))
}
