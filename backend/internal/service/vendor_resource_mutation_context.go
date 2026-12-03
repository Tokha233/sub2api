package service

import "context"

type vendorResourceMutationContextKey struct{}

func WithVendorResourceMutationVendorID(ctx context.Context, vendorID int64) context.Context {
	if ctx == nil {
		ctx = context.Background()
	}
	if vendorID <= 0 {
		return ctx
	}
	return context.WithValue(ctx, vendorResourceMutationContextKey{}, vendorID)
}

func VendorResourceMutationVendorIDFromContext(ctx context.Context) (int64, bool) {
	if ctx == nil {
		return 0, false
	}
	id, ok := ctx.Value(vendorResourceMutationContextKey{}).(int64)
	return id, ok && id > 0
}
