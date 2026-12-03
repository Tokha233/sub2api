package repository

import (
	"context"
	"database/sql"
	"errors"

	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
	"github.com/lib/pq"
)

// Serialize replacements for the same vendor. Keep the grant time for proxies
// that occur in both sets, even when clients send their request again.
func (r *vendorRepository) ReplaceVendorProxies(ctx context.Context, vendorID int64, ids []int64) error {
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	var lockedID int64
	err = tx.QueryRowContext(ctx, "SELECT id FROM vendors WHERE id=$1 FOR UPDATE", vendorID).Scan(&lockedID)
	if errors.Is(err, sql.ErrNoRows) {
		if len(ids) == 0 {
			return nil
		}
		return infraerrors.NotFound("VENDOR_NOT_FOUND", "vendor not found")
	}
	if err != nil {
		return err
	}
	// A nil JSON array and an empty array both clear the assignment.
	if ids == nil {
		ids = []int64{}
	}
	selected := pq.Array(ids)
	var allExist bool
	err = tx.QueryRowContext(ctx, `WITH requested AS (SELECT DISTINCT unnest($1::bigint[]) AS id),
  available AS (SELECT p.id FROM proxies p JOIN requested r USING (id)
   WHERE p.deleted_at IS NULL ORDER BY p.id FOR SHARE OF p)
  SELECT (SELECT count(*) FROM available)=(SELECT count(*) FROM requested)`, selected).Scan(&allExist)
	if err != nil {
		return err
	}
	if !allExist {
		return infraerrors.BadRequest("INVALID_PROXY_IDS", "one or more proxies were not found")
	}
	if _, err := tx.ExecContext(ctx, "DELETE FROM vendor_proxy_bindings WHERE vendor_id=$1 AND NOT (proxy_id=ANY($2::bigint[]))", vendorID, selected); err != nil {
		return err
	}
	if _, err := tx.ExecContext(ctx, `INSERT INTO vendor_proxy_bindings(vendor_id,proxy_id)
   SELECT $1,id FROM (SELECT DISTINCT unnest($2::bigint[]) AS id) requested ORDER BY id
   ON CONFLICT DO NOTHING`, vendorID, selected); err != nil {
		return err
	}
	return tx.Commit()
}
