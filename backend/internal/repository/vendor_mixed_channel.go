package repository

import (
	"context"
	"database/sql"

	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

// The preview and the template editor use the same assignable group catalog.
const vendorAssignableGroupPredicate = `g.vendor_assignable AND g.status='active' AND g.deleted_at IS NULL
 AND (NOT EXISTS (SELECT 1 FROM vendor_group_bindings WHERE vendor_id=$1)
 OR EXISTS (SELECT 1 FROM vendor_group_bindings WHERE vendor_id=$1 AND group_id=g.id))`

// Read the account authorization, group grants and member platforms in one
// snapshot. A missing group anywhere in the input invalidates the whole result.
func (r *vendorRepository) VendorGroupPlatforms(ctx context.Context, vendorID, accountID int64, groupIDs []int64) ([]service.VendorGroupPlatforms, error) {
	const query = `WITH caller AS (
		SELECT v.id FROM vendors v
		WHERE v.id=$1 AND lower(trim(v.status))='active' AND (
			($2::bigint=0 AND EXISTS (SELECT 1 FROM vendor_self_service_policies p WHERE p.vendor_id=v.id AND p.can_create_accounts))
			OR EXISTS (SELECT 1 FROM vendor_account_bindings b JOIN accounts a ON a.id=b.account_id
				WHERE b.vendor_id=v.id AND a.id=$2 AND a.deleted_at IS NULL)
		)
	), wanted AS (
		SELECT id,min(ord) AS ord FROM unnest($3::bigint[]) WITH ORDINALITY AS s(id,ord) WHERE id>0 GROUP BY id
	), visible AS (
		SELECT g.id,g.name FROM wanted JOIN groups g ON g.id=wanted.id WHERE EXISTS (SELECT 1 FROM caller) AND ` + vendorAssignableGroupPredicate + `
	)
	SELECT EXISTS (SELECT 1 FROM caller), wanted.id, visible.id, COALESCE(visible.name,''),
		ARRAY(SELECT DISTINCT a.platform FROM account_groups ag JOIN accounts a ON a.id=ag.account_id
		WHERE ag.group_id=visible.id AND a.id<>$2 AND a.deleted_at IS NULL AND a.status='active')
	FROM (VALUES(1)) AS anchor(n) LEFT JOIN wanted ON true LEFT JOIN visible ON visible.id=wanted.id ORDER BY wanted.ord`
	rows, err := r.db.QueryContext(ctx, query, vendorID, accountID, pq.Array(groupIDs))
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var groups []service.VendorGroupPlatforms
	for rows.Next() {
		var authorized bool
		var requested, visible sql.NullInt64
		var group service.VendorGroupPlatforms
		if err := rows.Scan(&authorized, &requested, &visible, &group.Name, pq.Array(&group.Platforms)); err != nil {
			return nil, err
		}
		if !authorized {
			if accountID > 0 {
				return nil, infraerrors.NotFound("", "Account not found")
			}
			return nil, infraerrors.Forbidden("", "Vendor account creation is disabled")
		}
		if requested.Valid {
			if !visible.Valid {
				return nil, service.ErrTemplateGroupUnavailable
			}
			group.ID = visible.Int64
			groups = append(groups, group)
		}
	}
	return groups, rows.Err()
}
