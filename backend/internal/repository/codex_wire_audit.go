package repository

import (
	"context"
	"encoding/json"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/service"
)

func (r *settingRepository) ListCodexWireEvents(ctx context.Context, family string, page, size int) ([]service.CodexWireEvent, int64, error) {
	client := clientFromContext(ctx, r.client)
	const where = " FROM codex_wire_events WHERE ($1::text = '' OR family = $1)"
	total, err := scanInt64(ctx, client, "SELECT COUNT(*)"+where, family)
	if err != nil {
		return nil, 0, err
	}
	rows, err := client.QueryContext(ctx, "SELECT id,family,account_id,machine_id,reason,detail,created_at"+where+" ORDER BY created_at DESC,id DESC LIMIT $2 OFFSET $3", family, size, (page-1)*size)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()
	events := make([]service.CodexWireEvent, 0)
	for rows.Next() {
		var e service.CodexWireEvent
		var detail []byte
		if err := rows.Scan(&e.ID, &e.Family, &e.AccountID, &e.MachineID, &e.Reason, &detail, &e.CreatedAt); err != nil {
			return nil, 0, err
		}
		if len(detail) > 0 {
			var fields map[string]any
			if json.Unmarshal(detail, &fields) == nil {
				e.Detail = fields
			}
		}
		events = append(events, e)
	}
	return events, total, rows.Err()
}

func (r *settingRepository) ListCodexClassBundles(ctx context.Context) ([]service.CodexBundleRecord, error) {
	client := clientFromContext(ctx, r.client)
	rows, err := client.QueryContext(ctx, `SELECT id,inputs_digest,COALESCE(content_digest,''),generator,uploaded_by,uploaded_at,size_bytes,summary,active
		FROM codex_class_bundles ORDER BY uploaded_at DESC,id DESC`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	records := make([]service.CodexBundleRecord, 0)
	for rows.Next() {
		var item service.CodexBundleRecord
		var raw []byte
		if err := rows.Scan(&item.ID, &item.InputsDigest, &item.ContentDigest, &item.Generator, &item.UploadedBy, &item.UploadedAt, &item.SizeBytes, &raw, &item.Active); err != nil {
			return nil, err
		}
		item.InputsDigestShort = shortCodexDigest(item.InputsDigest)
		item.ContentDigestShort = shortCodexDigest(item.ContentDigest)
		var summary service.CodexBundleSummary
		if json.Unmarshal(raw, &summary) == nil {
			item.Summary = summary
		}
		records = append(records, item)
	}
	return records, rows.Err()
}

func shortCodexDigest(digest string) string {
	digest = strings.TrimSpace(digest)
	return digest[:min(len(digest), 12)]
}
