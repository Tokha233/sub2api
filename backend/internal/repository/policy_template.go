package repository

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

func NewPolicyTemplateRepository(db *sql.DB) service.PolicyTemplateRepository {
	return &policyTemplateRepository{db: db}
}

const selectQuotaTemplate = `SELECT id,name,description,group_ids,policy,
 CASE WHEN account_options ? 'billing' THEN jsonb_build_object('billing',account_options->'billing') ELSE '{}'::jsonb END,
 is_default,type,base_rpm,base_tpm,concurrency,max_sessions,created_at,updated_at FROM policy_templates`

func scanQuotaTemplate(row interface{ Scan(...any) error }, extra ...any) (*model.PolicyTemplate, error) {
	var t model.PolicyTemplate
	var policy, options []byte
	fields := []any{&t.ID, &t.Name, &t.Description, pq.Array(&t.GroupIDs), &policy, &options, &t.IsDefault, &t.Type, &t.BaseRPM, &t.BaseTPM, &t.Concurrency, &t.MaxSessions, &t.CreatedAt, &t.UpdatedAt}
	err := row.Scan(append(fields, extra...)...)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, service.ErrPolicyTemplateNotFound
	}
	if err != nil {
		return nil, err
	}
	if err := json.Unmarshal(policy, &t.Policy); err != nil {
		return nil, err
	}
	if err := json.Unmarshal(options, &t.AccountOptions); err != nil {
		return nil, err
	}
	return &t, nil
}

func (r *policyTemplateRepository) List(ctx context.Context) ([]*model.PolicyTemplate, error) {
	rows, err := r.db.QueryContext(ctx, selectQuotaTemplate+" ORDER BY is_default DESC,id ASC")
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	result := make([]*model.PolicyTemplate, 0)
	for rows.Next() {
		t, err := scanQuotaTemplate(rows)
		if err != nil {
			return nil, err
		}
		result = append(result, t)
	}
	return result, rows.Err()
}

func (r *policyTemplateRepository) GetByID(ctx context.Context, id int64) (*model.PolicyTemplate, error) {
	return scanQuotaTemplate(r.db.QueryRowContext(ctx, selectQuotaTemplate+" WHERE id=$1", id))
}

// Serialize short administrator writes. Each patch sees the preceding committed
// policy, and replacing the one default is atomic even on an empty table.
func (r *policyTemplateRepository) write(ctx context.Context, fn func(*sql.Tx) error) error {
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if _, err := tx.ExecContext(ctx, "LOCK TABLE policy_templates IN SHARE ROW EXCLUSIVE MODE"); err != nil {
		return err
	}
	if err := fn(tx); err != nil {
		return err
	}
	return tx.Commit()
}

func clearOtherQuotaDefault(ctx context.Context, tx *sql.Tx, id int64) error {
	_, err := tx.ExecContext(ctx, "UPDATE policy_templates SET is_default=false,updated_at=now() WHERE is_default AND id<>$1", id)
	return err
}

func (r *policyTemplateRepository) Create(ctx context.Context, t *model.PolicyTemplate) error {
	return r.write(ctx, func(tx *sql.Tx) error {
		if t.IsDefault {
			if err := clearOtherQuotaDefault(ctx, tx, 0); err != nil {
				return err
			}
		}
		return insertPolicyTemplate(ctx, tx, t)
	})
}

func insertPolicyTemplate(ctx context.Context, tx *sql.Tx, t *model.PolicyTemplate) error {
	policy, err := json.Marshal(t.Policy)
	if err != nil {
		return err
	}
	opts, err := json.Marshal(t.AccountOptions)
	if err != nil {
		return err
	}
	return tx.QueryRowContext(ctx, `INSERT INTO policy_templates(name,description,group_ids,policy,is_default,type,base_rpm,base_tpm,concurrency,max_sessions,account_options)
 VALUES($1,$2,$3,$4::jsonb,$5,$6,$7,$8,$9,$10,$11::jsonb) RETURNING id,created_at,updated_at`, t.Name, t.Description, pq.Array(t.GroupIDs), string(policy), t.IsDefault, t.Type, t.BaseRPM, t.BaseTPM, t.Concurrency, t.MaxSessions, string(opts)).Scan(&t.ID, &t.CreatedAt, &t.UpdatedAt)
}

func (r *policyTemplateRepository) Edit(ctx context.Context, id int64, edit func(*model.PolicyTemplate) error) (*model.PolicyTemplate, error) {
	var result *model.PolicyTemplate
	err := r.write(ctx, func(tx *sql.Tx) error {
		t, err := scanQuotaTemplate(tx.QueryRowContext(ctx, selectQuotaTemplate+" WHERE id=$1", id))
		if err != nil {
			return err
		}
		if err := edit(t); err != nil {
			return err
		}
		if t.IsDefault {
			if err := clearOtherQuotaDefault(ctx, tx, id); err != nil {
				return err
			}
		}
		err = savePolicyTemplate(ctx, tx, t)
		result = t
		return err
	})
	return result, err
}

func savePolicyTemplate(ctx context.Context, tx *sql.Tx, t *model.PolicyTemplate) error {
	p, err := json.Marshal(t.Policy)
	if err != nil {
		return err
	}
	opts, err := json.Marshal(t.AccountOptions)
	if err != nil {
		return err
	}
	t.UpdatedAt = time.Now().UTC()
	_, err = tx.ExecContext(ctx, `UPDATE policy_templates SET name=$1,description=$2,group_ids=$3,policy=$4::jsonb,is_default=$5,type=$6,base_rpm=$7,base_tpm=$8,concurrency=$9,max_sessions=$10,updated_at=$12,account_options=account_options || $13::jsonb WHERE id=$11`, t.Name, t.Description, pq.Array(t.GroupIDs), string(p), t.IsDefault, t.Type, t.BaseRPM, t.BaseTPM, t.Concurrency, t.MaxSessions, t.ID, t.UpdatedAt, string(opts))
	return err
}

func (r *policyTemplateRepository) SetDefault(ctx context.Context, id int64) (*model.PolicyTemplate, error) {
	var result *model.PolicyTemplate
	err := r.write(ctx, func(tx *sql.Tx) error {
		t, err := scanQuotaTemplate(tx.QueryRowContext(ctx, selectQuotaTemplate+" WHERE id=$1", id))
		if err != nil {
			return err
		}
		if err = clearOtherQuotaDefault(ctx, tx, id); err != nil {
			return err
		}
		if _, err = tx.ExecContext(ctx, "UPDATE policy_templates SET is_default=true,updated_at=now() WHERE id=$1", id); err != nil {
			return err
		}
		t.IsDefault = true
		result = t
		return nil
	})
	return result, err
}

func (r *policyTemplateRepository) Delete(ctx context.Context, id int64) error {
	var deleted int64
	err := r.db.QueryRowContext(ctx, "DELETE FROM policy_templates WHERE id=$1 RETURNING id", id).Scan(&deleted)
	if errors.Is(err, sql.ErrNoRows) {
		return service.ErrPolicyTemplateNotFound
	}
	return err
}
