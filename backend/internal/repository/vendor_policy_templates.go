package repository

import (
	"context"
	"database/sql"
	"errors"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

func (r *policyTemplateRepository) VendorTemplates(ctx context.Context, vendorID int64) ([]service.VendorTemplate, error) {
	// Template details are readable by the owner and explicitly granted suppliers.
	rows, err := r.db.QueryContext(ctx, `SELECT v.*, ownership.vendor_id IS NOT NULL
 FROM (`+selectQuotaTemplate+`) v
 LEFT JOIN vendor_policy_template_ownership ownership ON ownership.policy_template_id=v.id AND ownership.vendor_id=$1
 WHERE ownership.vendor_id IS NOT NULL OR EXISTS (
 SELECT 1 FROM vendor_policy_template_bindings b WHERE b.vendor_id=$1 AND b.policy_template_id=v.id)
 ORDER BY v.name,v.id`, vendorID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	result := []service.VendorTemplate{}
	for rows.Next() {
		var owned bool
		t, err := scanQuotaTemplate(rows, &owned)
		if err != nil {
			return nil, err
		}
		result = append(result, service.VendorTemplate{Template: t, Owned: owned})
	}
	return result, rows.Err()
}

type templatePolicyAccessDB interface {
	ExecContext(context.Context, string, ...any) (sql.Result, error)
	QueryRowContext(context.Context, string, ...any) *sql.Row
}

func vendorTemplateWriteLimits(ctx context.Context, db templatePolicyAccessDB, vendorID, id int64, lock bool) (service.VendorTemplateLimits, error) {
	var limits service.VendorTemplateLimits
	_, err := db.ExecContext(ctx, `INSERT INTO vendor_self_service_policies(vendor_id) SELECT id FROM vendors WHERE id=$1 ON CONFLICT DO NOTHING`, vendorID)
	if err != nil {
		return limits, err
	}
	q := `SELECT can_manage_policy_templates,max_policy_templates,max_priority,max_concurrency_per_account FROM vendor_self_service_policies WHERE vendor_id=$1`
	if lock {
		q += " FOR UPDATE"
	}
	var enabled bool
	var capacity int
	if err = db.QueryRowContext(ctx, q, vendorID).Scan(&enabled, &capacity, &limits.Priority, &limits.Concurrency); err != nil {
		return limits, err
	}
	if !enabled {
		return limits, service.ErrVendorGroupDisabled
	}
	if id == 0 {
		var count int
		err = db.QueryRowContext(ctx, "SELECT count(*) FROM vendor_policy_template_ownership WHERE vendor_id=$1", vendorID).Scan(&count)
		if err == nil && count >= capacity {
			return limits, service.ErrVendorGroupCapacity
		}
	} else {
		q = "SELECT policy_template_id FROM vendor_policy_template_ownership WHERE vendor_id=$1 AND policy_template_id=$2"
		if lock {
			q += " FOR UPDATE"
		}
		var found int64
		err = db.QueryRowContext(ctx, q, vendorID, id).Scan(&found)
		if errors.Is(err, sql.ErrNoRows) {
			return limits, service.ErrVendorGroupInvisible
		}
	}
	return limits, err
}

func (r *policyTemplateRepository) CheckVendorTemplateWrite(ctx context.Context, vendorID, id int64) error {
	_, err := vendorTemplateWriteLimits(ctx, r.db, vendorID, id, false)
	return err
}

func checkTemplateGroupSelection(ctx context.Context, tx *sql.Tx, vendorID int64, groups []int64) error {
	if len(groups) == 0 {
		return nil
	}
	// Keep the catalog membership stable while the template is written.
	if _, err := tx.ExecContext(ctx, "LOCK TABLE vendor_group_bindings IN SHARE MODE"); err != nil {
		return err
	}
	var allowed bool
	err := tx.QueryRowContext(ctx, `WITH selected AS (SELECT DISTINCT unnest($2::bigint[]) AS id),
 allowed AS (SELECT g.id FROM groups g JOIN selected s ON s.id=g.id
 WHERE g.vendor_assignable AND g.status='active' AND g.deleted_at IS NULL
 AND (NOT EXISTS (SELECT 1 FROM vendor_group_bindings WHERE vendor_id=$1)
 OR EXISTS (SELECT 1 FROM vendor_group_bindings WHERE vendor_id=$1 AND group_id=g.id)) FOR SHARE OF g)
 SELECT (SELECT count(*) FROM selected)=(SELECT count(*) FROM allowed)`, vendorID, pq.Array(groups)).Scan(&allowed)
	if err != nil {
		return err
	}
	if !allowed {
		return service.ErrTemplateGroupUnavailable
	}
	return nil
}

func (r *policyTemplateRepository) SaveVendorTemplate(ctx context.Context, vendorID, id int64, groups []int64, edit func(*model.PolicyTemplate, service.VendorTemplateLimits) error) (*model.PolicyTemplate, error) {
	var t *model.PolicyTemplate
	err := r.write(ctx, func(tx *sql.Tx) error {
		limits, err := vendorTemplateWriteLimits(ctx, tx, vendorID, id, true)
		if err != nil {
			return err
		}
		if err = checkTemplateGroupSelection(ctx, tx, vendorID, groups); err != nil {
			return err
		}
		t = &model.PolicyTemplate{}
		if id != 0 {
			t, err = scanQuotaTemplate(tx.QueryRowContext(ctx, selectQuotaTemplate+" WHERE id=$1", id))
			if errors.Is(err, service.ErrPolicyTemplateNotFound) {
				return service.ErrVendorGroupInvisible
			}
			if err != nil {
				return err
			}
		}
		if err = edit(t, limits); err != nil {
			return err
		}
		action := "policy_template.update"
		if id == 0 {
			action = "policy_template.create"
			if err = insertPolicyTemplate(ctx, tx, t); err != nil {
				return err
			}
			_, err = tx.ExecContext(ctx, `INSERT INTO vendor_policy_template_ownership(vendor_id,policy_template_id) VALUES($1,$2)`, vendorID, t.ID)
			if err != nil {
				return err
			}
			_, err = tx.ExecContext(ctx, `INSERT INTO vendor_policy_template_bindings(vendor_id,policy_template_id) VALUES($1,$2) ON CONFLICT DO NOTHING`, vendorID, t.ID)
		} else {
			err = savePolicyTemplate(ctx, tx, t)
		}
		if err != nil {
			return err
		}
		_, err = tx.ExecContext(ctx, `INSERT INTO vendor_audit_logs(vendor_id,action,resource_type,resource_id,metadata) VALUES($1,$2,'policy_template',$3,jsonb_build_object('group_ids',$4::bigint[]))`, vendorID, action, t.ID, pq.Array(t.GroupIDs))
		return err
	})
	if err != nil {
		return nil, err
	}
	return t, nil
}

func (r *policyTemplateRepository) DeleteVendorTemplate(ctx context.Context, vendorID, id int64) error {
	return r.write(ctx, func(tx *sql.Tx) error {
		if _, err := vendorTemplateWriteLimits(ctx, tx, vendorID, id, true); err != nil {
			return err
		}
		var deleted int64
		err := tx.QueryRowContext(ctx, "DELETE FROM policy_templates WHERE id=$1 RETURNING id", id).Scan(&deleted)
		if errors.Is(err, sql.ErrNoRows) {
			return service.ErrVendorGroupInvisible
		}
		if err != nil {
			return err
		}
		if _, err = tx.ExecContext(ctx, "DELETE FROM vendor_policy_template_ownership WHERE vendor_id=$1 AND policy_template_id=$2", vendorID, id); err != nil {
			return err
		}
		if _, err = tx.ExecContext(ctx, "DELETE FROM vendor_policy_template_bindings WHERE vendor_id=$1 AND policy_template_id=$2", vendorID, id); err != nil {
			return err
		}
		_, err = tx.ExecContext(ctx, `INSERT INTO vendor_audit_logs(vendor_id,action,resource_type,resource_id,metadata) VALUES($1,'policy_template.delete','policy_template',$2,'{}')`, vendorID, id)
		return err
	})
}
