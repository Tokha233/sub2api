package repository

import (
	"context"
	"database/sql"
	"encoding/json"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

func (r *vendorRepository) ListVendorAudit(ctx context.Context, vendorID int64, limit int) ([]*model.VendorAuditLog, error) {
	if limit < 1 || limit > 500 {
		limit = 100
	}
	rows, err := r.db.QueryContext(ctx, `
		SELECT id,vendor_id,action,resource_type,resource_id,metadata,created_at
		FROM vendor_audit_logs WHERE vendor_id=$1
		ORDER BY created_at DESC,id DESC LIMIT $2
	`, vendorID, limit)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	result := make([]*model.VendorAuditLog, 0)
	for rows.Next() {
		item := new(model.VendorAuditLog)
		var resourceID sql.NullInt64
		var metadata []byte
		if err := rows.Scan(&item.ID, &item.VendorID, &item.Action, &item.ResourceType, &resourceID, &metadata, &item.CreatedAt); err != nil {
			return nil, err
		}
		if resourceID.Valid {
			item.ResourceID = &resourceID.Int64
		}
		item.Metadata = make(map[string]any)
		if len(metadata) > 0 {
			if err := json.Unmarshal(metadata, &item.Metadata); err != nil {
				return nil, err
			}
		}
		result = append(result, item)
	}
	return result, rows.Err()
}

func (r *vendorRepository) RecordVendorAudit(ctx context.Context, vendorID int64, action, resourceType string, resourceID int64, metadata map[string]any) error {
	data, err := json.Marshal(metadata)
	if err != nil {
		return err
	}
	_, err = r.db.ExecContext(ctx, `INSERT INTO vendor_audit_logs(vendor_id,action,resource_type,resource_id,metadata) VALUES ($1,$2,$3,$4,$5::jsonb)`, vendorID, action, resourceType, resourceID, string(data))
	return err
}
