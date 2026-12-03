package service

import "context"

type accountMutationVendorKey struct{}

func WithAccountMutationVendorID(ctx context.Context, vendorID int64) context.Context {
	if ctx == nil {
		ctx = context.Background()
	}
	if vendorID <= 0 {
		return ctx
	}
	return context.WithValue(ctx, accountMutationVendorKey{}, vendorID)
}

func AccountMutationVendorIDFromContext(ctx context.Context) (int64, bool) {
	if ctx == nil {
		return 0, false
	}
	id, ok := ctx.Value(accountMutationVendorKey{}).(int64)
	return id, ok && id > 0
}
