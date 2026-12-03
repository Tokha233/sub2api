package service

import (
	"context"

	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
)

type VendorGroupPlatforms struct {
	ID        int64
	Name      string
	Platforms []string
}

type VendorGroupCompatibilityRepository interface {
	VendorGroupPlatforms(ctx context.Context, vendorID, accountID int64, groupIDs []int64) ([]VendorGroupPlatforms, error)
}

func (s *VendorService) CheckVendorMixedChannel(ctx context.Context, vendorID, accountID int64, platform string, groupIDs []int64) (*MixedChannelError, error) {
	reader, ok := s.repo.(VendorGroupCompatibilityRepository)
	if !ok {
		return nil, infraerrors.ServiceUnavailable("", "Mixed-channel validation is unavailable")
	}
	groups, err := reader.VendorGroupPlatforms(ctx, vendorID, accountID, groupIDs)
	if err != nil {
		return nil, err
	}
	current := getAccountPlatform(platform)
	if current == "" {
		return nil, nil
	}
	for _, group := range groups {
		for _, member := range group.Platforms {
			if other := getAccountPlatform(member); other != "" && other != current {
				return &MixedChannelError{GroupID: group.ID, GroupName: group.Name, CurrentPlatform: current, OtherPlatform: other}, nil
			}
		}
	}
	return nil, nil
}
