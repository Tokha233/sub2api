package repository

import (
	"context"

	dbent "github.com/Wei-Shaw/sub2api/ent"
	"github.com/Wei-Shaw/sub2api/internal/service"
)

// insertGroupVendorAudit records one vendor portal audit row inside the same
// transaction as a group-scoped usage mutation. Admin and background writes
// carry no vendor context and stay out of the vendor audit ledger.
func insertGroupVendorAudit(ctx context.Context, client *dbent.Client, action string, accountID int64) error {
	if action == "" {
		return nil
	}
	vendorID, scoped := service.AccountMutationVendorIDFromContext(ctx)
	if !scoped {
		return nil
	}
	_, err := client.ExecContext(ctx, `
		INSERT INTO vendor_audit_logs(vendor_id,action,resource_type,resource_id,metadata)
		VALUES ($1,$2,'account',$3,'{}'::jsonb)
	`, vendorID, action, accountID)
	return err
}
