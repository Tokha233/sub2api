package repository

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
	"strings"
)

func (r *vendorRepository) ListManagedVendorGroups(ctx context.Context, vendorID int64) ([]model.VendorManagedGroup, error) {
	rows, err := r.db.QueryContext(ctx, `SELECT g.id,g.name,coalesce(g.description,''),g.platform,g.rpm_limit,g.rate_multiplier,g.subscription_type,g.is_exclusive,g.vendor_assignable,
  COALESCE(stats.total,0),COALESCE(stats.active,0),COALESCE(stats.rate_limited,0),g.status,ownership.group_id IS NOT NULL,ownership.group_id IS NULL
 FROM groups g LEFT JOIN vendor_group_ownership ownership ON ownership.vendor_id=$1 AND ownership.group_id=g.id
 LEFT JOIN (SELECT ag.group_id,
				COUNT(*) FILTER (WHERE a.deleted_at IS NULL) AS total,
				COUNT(*) FILTER (WHERE a.deleted_at IS NULL
					AND a.status = 'active'
					AND a.schedulable = true
					AND (a.expires_at IS NULL OR a.expires_at > NOW() OR a.auto_pause_on_expired = FALSE)
					AND (a.rate_limit_reset_at IS NULL OR a.rate_limit_reset_at <= NOW())
					AND (a.overload_until IS NULL OR a.overload_until <= NOW())
					AND (a.temp_unschedulable_until IS NULL OR a.temp_unschedulable_until <= NOW())) AS active,
				COUNT(*) FILTER (WHERE a.deleted_at IS NULL
					AND a.status = 'active'
					AND a.schedulable = true
					AND (a.expires_at IS NULL OR a.expires_at > NOW() OR a.auto_pause_on_expired = FALSE)
					AND (
						a.rate_limit_reset_at > NOW() OR
						a.overload_until > NOW() OR
						a.temp_unschedulable_until > NOW()
					)) AS rate_limited
			FROM account_groups ag
			JOIN accounts a ON a.id = ag.account_id
			 GROUP BY ag.group_id) stats ON stats.group_id=g.id WHERE g.deleted_at IS NULL ORDER BY g.name,g.id`, vendorID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := make([]model.VendorManagedGroup, 0)
	for rows.Next() {
		var v model.VendorManagedGroup
		if err := rows.Scan(&v.ID, &v.Name, &v.Description, &v.Platform, &v.RPMLimit, &v.RateMultiplier, &v.SubscriptionType, &v.Exclusive, &v.VendorAssignable, &v.AccountCount, &v.ActiveAccountCount, &v.RateLimitedAccountCount, &v.Status, &v.Owned, &v.ReadOnly); err != nil {
			return nil, err
		}
		out = append(out, v)
	}
	return out, rows.Err()
}
func groupVendorPolicy(ctx context.Context, exec sqlExecutor, id int64, lock bool) ([]string, int, error) {
	if _, err := exec.ExecContext(ctx, `INSERT INTO vendor_self_service_policies (vendor_id)
			SELECT id FROM vendors WHERE id=$1
			ON CONFLICT (vendor_id) DO NOTHING`, id); err != nil {
		return nil, 0, err
	}
	query := "SELECT can_manage_groups, allowed_platforms, max_groups FROM vendor_self_service_policies WHERE vendor_id=$1"
	if lock {
		query += " FOR UPDATE"
	}
	var enabled bool
	var platforms pq.StringArray
	var maxGroups int
	if err := scanSingleRow(ctx, exec, query, []any{id}, &enabled, &platforms, &maxGroups); err != nil {
		return nil, 0, err
	}
	if !enabled {
		return nil, 0, service.ErrVendorGroupDisabled
	}
	return platforms, maxGroups, nil
}
func checkGroupOwner(ctx context.Context, exec sqlExecutor, vendorID, groupID int64, lock bool) error {
	query := "SELECT 1 FROM vendor_group_ownership WHERE vendor_id=$1 AND group_id=$2"
	if lock {
		query += " FOR UPDATE"
	}
	var found int
	err := scanSingleRow(ctx, exec, query, []any{vendorID, groupID}, &found)
	if errors.Is(err, sql.ErrNoRows) {
		return service.ErrVendorGroupInvisible
	}
	return err
}
func validateVendorGroupPlatform(platforms []string, platform string) error {
	for _, item := range platforms {
		if platform != "" && strings.EqualFold(strings.TrimSpace(item), platform) {
			return nil
		}
	}
	return service.ErrVendorGroupPlatform
}
func (r *vendorRepository) CheckManagedVendorGroupPlatform(ctx context.Context, id int64, platform string) error {
	list, _, err := groupVendorPolicy(ctx, r.db, id, false)
	if err != nil {
		return err
	}
	return validateVendorGroupPlatform(list, platform)
}
func (r *vendorRepository) CheckManagedVendorGroup(ctx context.Context, vendorID, groupID int64) error {
	if _, _, err := groupVendorPolicy(ctx, r.db, vendorID, false); err != nil {
		return err
	}
	return checkGroupOwner(ctx, r.db, vendorID, groupID, false)
}
func (r *groupRepository) withVendorGroupMutation(ctx context.Context, owner int64, action string, group *service.Group, apply func(context.Context, *groupRepository) error) error {
	tx, err := r.client.Tx(ctx)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	sqlClient := tx.Client()
	platforms, maximum, err := groupVendorPolicy(ctx, sqlClient, owner, true)
	if err != nil {
		return err
	}
	if action == "create" {
		if err = validateVendorGroupPlatform(platforms, group.Platform); err != nil {
			return err
		}
		var count int
		if err = scanSingleRow(ctx, sqlClient, `SELECT COUNT(*) FROM vendor_group_ownership WHERE vendor_id=$1`, []any{owner}, &count); err != nil {
			return err
		}
		if count >= maximum {
			return service.ErrVendorGroupCapacity
		}
	} else if err = checkGroupOwner(ctx, sqlClient, owner, group.ID, true); err != nil {
		return err
	}
	if err = apply(service.WithVendorGroupMutation(ctx, 0), &groupRepository{client: sqlClient, sql: sqlClient}); err != nil {
		return err
	}
	metadata := map[string]any{}
	switch action {
	case "create":
		if _, err = sqlClient.ExecContext(ctx, `INSERT INTO vendor_group_ownership (vendor_id,group_id) VALUES ($1,$2)`, owner, group.ID); err != nil {
			return err
		}
		if _, err = sqlClient.ExecContext(ctx, `INSERT INTO vendor_group_bindings (vendor_id,group_id,created_at) VALUES ($1,$2,NOW()) ON CONFLICT DO NOTHING`, owner, group.ID); err != nil {
			return err
		}
		metadata["platform"] = group.Platform
		metadata["rpm_limit"] = group.RPMLimit
	case "update":
		metadata["status"] = group.Status
		metadata["rpm_limit"] = group.RPMLimit
	case "delete":
		if _, err = sqlClient.ExecContext(ctx, `DELETE FROM vendor_group_bindings WHERE vendor_id=$1 AND group_id=$2`, owner, group.ID); err != nil {
			return err
		}
		if _, err = sqlClient.ExecContext(ctx, `DELETE FROM vendor_group_ownership WHERE vendor_id=$1 AND group_id=$2`, owner, group.ID); err != nil {
			return err
		}
	}
	payload, err := json.Marshal(metadata)
	if err != nil {
		return err
	}
	if _, err = sqlClient.ExecContext(ctx, `INSERT INTO vendor_audit_logs (vendor_id,action,resource_type,resource_id,metadata)
			VALUES ($1,$2,$3,$4,$5::jsonb)`, owner, "group."+action, "group", group.ID, string(payload)); err != nil {
		return err
	}
	return tx.Commit()
}
