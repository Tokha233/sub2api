package repository

import (
	"context"
	"database/sql"

	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

// The preview and the template editor use the same assignable group catalog.
const vendorAssignableGroupPredicate = `g.vendor_assignable AND g.status='active' AND g.deleted_at IS NULL
 AND (NOT EXISTS (SELECT 1 FROM vendor_group_bindings WHERE vendor_id=$1)
 OR EXISTS (SELECT 1 FROM vendor_group_bindings WHERE vendor_id=$1 AND group_id=g.id))`

// Check all grants before reading any member platforms. Both observations use
// the same snapshot, including any account binding that authorized the preview.
func (r *vendorRepository) VendorGroupPlatforms(ctx context.Context, vendorID, accountID int64, groupIDs []int64, compareMembers bool) ([]service.VendorGroupPlatforms, error) {
	tx, err := r.db.BeginTx(ctx, &sql.TxOptions{ReadOnly: true, Isolation: sql.LevelRepeatableRead})
	if err != nil {
		return nil, err
	}
	defer tx.Rollback()
	const validate = `WITH requested AS (SELECT DISTINCT id FROM unnest($3::bigint[]) AS s(id) WHERE id>0)
	SELECT EXISTS (
		SELECT 1 FROM vendors v WHERE v.id=$1 AND lower(trim(v.status))='active' AND (
			($2::bigint=0 AND EXISTS (SELECT 1 FROM vendor_self_service_policies p WHERE p.vendor_id=v.id AND p.can_create_accounts))
			OR EXISTS (SELECT 1 FROM vendor_account_bindings b JOIN accounts a ON a.id=b.account_id
				WHERE b.vendor_id=v.id AND a.id=$2 AND a.deleted_at IS NULL)
		)
	) AND NOT EXISTS (
		SELECT 1 FROM requested s WHERE NOT EXISTS (SELECT 1 FROM groups g WHERE g.id=s.id AND ` + vendorAssignableGroupPredicate + `)
	)`
	var allowed bool
	if err := tx.QueryRowContext(ctx, validate, vendorID, accountID, pq.Array(groupIDs)).Scan(&allowed); err != nil {
		return nil, err
	}
	if !allowed {
		return nil, service.ErrTemplateGroupUnavailable
	}
	if !compareMembers {
		return nil, tx.Commit()
	}
	const members = `WITH requested AS (
		SELECT id,min(ord) AS ord FROM unnest($1::bigint[]) WITH ORDINALITY AS s(id,ord) WHERE id>0 GROUP BY id
	)
	SELECT g.id,g.name,ARRAY(
		SELECT DISTINCT a.platform FROM account_groups ag JOIN accounts a ON a.id=ag.account_id
		WHERE ag.group_id=g.id AND a.id<>$2 AND a.deleted_at IS NULL AND a.status='active'
	) FROM requested JOIN groups g ON g.id=requested.id ORDER BY requested.ord`
	rows, err := tx.QueryContext(ctx, members, pq.Array(groupIDs), accountID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var groups []service.VendorGroupPlatforms
	for rows.Next() {
		var group service.VendorGroupPlatforms
		if err := rows.Scan(&group.ID, &group.Name, pq.Array(&group.Platforms)); err != nil {
			return nil, err
		}
		groups = append(groups, group)
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	return groups, tx.Commit()
}
