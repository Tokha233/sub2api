package repository

import (
	"context"
	"database/sql"
	"encoding/json"
	"fmt"
	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
	"strings"
)

type alertWebhookRepository struct{ db *sql.DB }

func NewAlertWebhookRepository(db *sql.DB) service.AlertWebhookRepository {
	return &alertWebhookRepository{db: db}
}
func scanAlertRule(row rowScanner) (*model.AlertRule, error) {
	var v model.AlertRule
	var ids pq.Int64Array
	if err := row.Scan(&v.ID, &v.Name, &v.Type, &v.Threshold, &v.WindowSecs, &v.CooldownSecs, &ids, &v.Enabled, &v.CreatedAt, &v.UpdatedAt); err != nil {
		return nil, err
	}
	v.ChannelIDs = []int64(ids)
	if v.ChannelIDs == nil {
		v.ChannelIDs = []int64{}
	}
	return &v, nil
}
func scanAlertChannel(row rowScanner) (*model.AlertWebhookChannel, error) {
	var v model.AlertWebhookChannel
	var raw []byte
	if err := row.Scan(&v.ID, &v.Name, &v.Type, &v.URL, &raw, &v.Enabled, &v.CreatedAt, &v.UpdatedAt); err != nil {
		return nil, err
	}
	v.HeadersJSON = map[string]string{}
	if len(raw) > 0 {
		_ = json.Unmarshal(raw, &v.HeadersJSON)
	}
	return &v, nil
}
func (r *alertWebhookRepository) ListDeliveryLogs(ctx context.Context, f model.AlertDeliveryLogFilter) ([]*model.AlertDeliveryLog, int64, error) {
	clauses := []string{"1=1"}
	var args []any
	if f.ChannelID != nil {
		args = append(args, *f.ChannelID)
		clauses = append(clauses, fmt.Sprintf("channel_id = $%d", len(args)))
	}
	if f.RuleID != nil {
		args = append(args, *f.RuleID)
		clauses = append(clauses, fmt.Sprintf("rule_id = $%d", len(args)))
	}
	where := strings.Join(clauses, " AND ")
	var total int64
	if err := r.db.QueryRowContext(ctx, "SELECT COUNT(*) FROM alert_delivery_logs WHERE "+where, args...).Scan(&total); err != nil {
		return nil, 0, err
	}
	if f.Limit <= 0 {
		f.Limit = 50
	}
	if f.Offset < 0 {
		f.Offset = 0
	}
	query := `SELECT id, rule_id, channel_id, payload_json, status, http_status, response_body, elapsed_ms, error_msg, created_at
            FROM alert_delivery_logs
            WHERE ` + where + fmt.Sprintf(" ORDER BY created_at DESC LIMIT $%d OFFSET $%d", len(args)+1, len(args)+2)
	args = append(args, f.Limit, f.Offset)
	rows, err := r.db.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()
	var result []*model.AlertDeliveryLog
	for rows.Next() {
		var v model.AlertDeliveryLog
		var payload []byte
		if err := rows.Scan(&v.ID, &v.RuleID, &v.ChannelID, &payload, &v.Status, &v.HTTPStatus, &v.ResponseBody, &v.ElapsedMS, &v.ErrorMsg, &v.CreatedAt); err != nil {
			return nil, 0, err
		}
		v.PayloadJSON = string(payload)
		result = append(result, &v)
	}
	return result, total, rows.Err()
}
func (r *alertWebhookRepository) ListChannels(ctx context.Context) ([]*model.AlertWebhookChannel, error) {
	rows, err := r.db.QueryContext(ctx, `
		SELECT id, name, type, url, headers_json, enabled, created_at, updated_at
		FROM alert_webhook_channels
		ORDER BY id ASC
	`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var result []*model.AlertWebhookChannel
	for rows.Next() {
		v, err := scanAlertChannel(rows)
		if err != nil {
			return nil, err
		}
		result = append(result, v)
	}
	return result, rows.Err()
}
func (r *alertWebhookRepository) GetChannelByID(ctx context.Context, id int64) (*model.AlertWebhookChannel, error) {
	return scanAlertChannel(r.db.QueryRowContext(ctx, `
		SELECT id, name, type, url, headers_json, enabled, created_at, updated_at
		FROM alert_webhook_channels
		WHERE id = $1
	`, id))
}
func (r *alertWebhookRepository) CreateChannel(ctx context.Context, v *model.AlertWebhookChannel) error {
	headers, err := json.Marshal(v.HeadersJSON)
	if err != nil {
		return err
	}
	return r.db.QueryRowContext(ctx, `
		INSERT INTO alert_webhook_channels (name, type, url, headers_json, enabled)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id, created_at, updated_at
	`, v.Name, v.Type, v.URL, string(headers), v.Enabled).Scan(&v.ID, &v.CreatedAt, &v.UpdatedAt)
}
func (r *alertWebhookRepository) UpdateChannel(ctx context.Context, v *model.AlertWebhookChannel) error {
	headers, err := json.Marshal(v.HeadersJSON)
	if err != nil {
		return err
	}
	return r.db.QueryRowContext(ctx, `
		UPDATE alert_webhook_channels
		SET name = $1, type = $2, url = $3, headers_json = $4, enabled = $5, updated_at = now()
		WHERE id = $6
		RETURNING updated_at
	`, v.Name, v.Type, v.URL, string(headers), v.Enabled, v.ID).Scan(&v.UpdatedAt)
}
func (r *alertWebhookRepository) DeleteChannel(ctx context.Context, id int64) error {
	_, err := r.db.ExecContext(ctx, `DELETE FROM alert_webhook_channels WHERE id = $1`, id)
	return err
}
func (r *alertWebhookRepository) ListRules(ctx context.Context) ([]*model.AlertRule, error) {
	rows, err := r.db.QueryContext(ctx, `
		SELECT id, name, type, threshold, window_secs, cooldown_secs, channel_ids, enabled, created_at, updated_at
		FROM alert_rules
		ORDER BY id ASC
	`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var result []*model.AlertRule
	for rows.Next() {
		v, err := scanAlertRule(rows)
		if err != nil {
			return nil, err
		}
		result = append(result, v)
	}
	return result, rows.Err()
}
func (r *alertWebhookRepository) GetRuleByID(ctx context.Context, id int64) (*model.AlertRule, error) {
	return scanAlertRule(r.db.QueryRowContext(ctx, `
		SELECT id, name, type, threshold, window_secs, cooldown_secs, channel_ids, enabled, created_at, updated_at
		FROM alert_rules
		WHERE id = $1
	`, id))
}
func (r *alertWebhookRepository) CreateRule(ctx context.Context, v *model.AlertRule) error {
	return r.db.QueryRowContext(ctx, `
		INSERT INTO alert_rules (name, type, threshold, window_secs, cooldown_secs, channel_ids, enabled)
		VALUES ($1, $2, $3, $4, $5, $6::bigint[], $7)
		RETURNING id, created_at, updated_at
	`, v.Name, v.Type, v.Threshold, v.WindowSecs, v.CooldownSecs, pq.Array(v.ChannelIDs), v.Enabled).Scan(&v.ID, &v.CreatedAt, &v.UpdatedAt)
}
func (r *alertWebhookRepository) UpdateRule(ctx context.Context, v *model.AlertRule) error {
	return r.db.QueryRowContext(ctx, `
		UPDATE alert_rules
		SET name = $1, type = $2, threshold = $3, window_secs = $4, cooldown_secs = $5,
		    channel_ids = $6::bigint[], enabled = $7, updated_at = now()
		WHERE id = $8
		RETURNING updated_at
	`, v.Name, v.Type, v.Threshold, v.WindowSecs, v.CooldownSecs, pq.Array(v.ChannelIDs), v.Enabled, v.ID).Scan(&v.UpdatedAt)
}
func (r *alertWebhookRepository) DeleteRule(ctx context.Context, id int64) error {
	_, err := r.db.ExecContext(ctx, `DELETE FROM alert_rules WHERE id = $1`, id)
	return err
}

func (r *alertWebhookRepository) CreateDeliveryLog(ctx context.Context, v *model.AlertDeliveryLog) error {
	_, err := r.db.ExecContext(ctx, `INSERT INTO alert_delivery_logs(rule_id,channel_id,payload_json,status,http_status,response_body,elapsed_ms,error_msg)
 VALUES($1,$2,$3::jsonb,$4,$5,$6,$7,$8)`, v.RuleID, v.ChannelID, v.PayloadJSON, v.Status, v.HTTPStatus, v.ResponseBody, v.ElapsedMS, v.ErrorMsg)
	return err
}
