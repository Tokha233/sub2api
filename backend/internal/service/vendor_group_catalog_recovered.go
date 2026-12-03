package service

import (
	"context"
	"errors"
	"github.com/Wei-Shaw/sub2api/internal/model"
)

var (
	ErrVendorGroupDisabled  = errors.New("This operation is not enabled for the vendor")
	ErrVendorGroupInvisible = errors.New("Resource not found")
	ErrVendorGroupCapacity  = errors.New("Vendor policy limit exceeded")
	ErrVendorGroupPlatform  = errors.New("The selected platform is not allowed")
)

type VendorGroupCatalog interface {
	ListManagedVendorGroups(context.Context, int64) ([]model.VendorManagedGroup, error)
	CheckManagedVendorGroup(context.Context, int64, int64) error
	CheckManagedVendorGroupPlatform(context.Context, int64, string) error
}
type vendorGroupMutationKey struct{}

func WithVendorGroupMutation(ctx context.Context, vendorID int64) context.Context {
	return context.WithValue(ctx, vendorGroupMutationKey{}, vendorID)
}
func VendorGroupMutationOwner(ctx context.Context) int64 {
	id, _ := ctx.Value(vendorGroupMutationKey{}).(int64)
	return id
}
