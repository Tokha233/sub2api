package repository

import (
	"context"
	"database/sql"

	"github.com/Wei-Shaw/sub2api/internal/service"
)

type onboardingReportRepository struct{ db *sql.DB }

func NewOnboardingReportRepository(db *sql.DB) service.OnboardingReportReader {
	return &onboardingReportRepository{db: db}
}

func (r *onboardingReportRepository) ListRules(ctx context.Context, vendorID *int64) ([]service.OnboardingRule, error) {
	rows, err := r.db.QueryContext(ctx, `
   SELECT id, name, enabled, check_interval_secs, trigger_type, trigger_threshold, trigger_operator,
          action_count, action_proxy_mode, action_proxy_id, action_template_id, action_group_id,
          created_at, updated_at, CASE WHEN $1::bigint IS NOT NULL THEN vendor_id END
   FROM onboarding_rules WHERE ($1::bigint IS NULL OR vendor_id = $1)
   ORDER BY created_at DESC`, vendorID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	result := make([]service.OnboardingRule, 0)
	for rows.Next() {
		var v service.OnboardingRule
		err = rows.Scan(&v.ID, &v.Name, &v.Enabled, &v.CheckIntervalSecs, &v.TriggerType, &v.TriggerThreshold, &v.TriggerOperator,
			&v.ActionCount, &v.ActionProxyMode, &v.ActionProxyID, &v.ActionTemplateID, &v.ActionGroupID,
			&v.CreatedAt, &v.UpdatedAt, &v.VendorID)
		if err != nil {
			return nil, err
		}
		result = append(result, v)
	}
	return result, rows.Err()
}

func (r *onboardingReportRepository) QueueStats(ctx context.Context, vendorID *int64) (service.OnboardingQueueStats, error) {
	var result service.OnboardingQueueStats
	rows, err := r.db.QueryContext(ctx, `SELECT status, COUNT(*) FROM onboarding_queue_items
     WHERE ($1::bigint IS NULL OR vendor_id = $1) GROUP BY status`, vendorID)
	if err != nil {
		return result, err
	}
	defer rows.Close()
	for rows.Next() {
		var status string
		var n int64
		if err := rows.Scan(&status, &n); err != nil {
			return result, err
		}
		switch status {
		case "pending":
			result.Pending = n
		case "processing":
			result.Processing = n
		case "failed":
			result.Failed = n
		case "imported":
			result.Imported = n
		case "duplicate":
			result.Duplicate = n
		case "invalid":
			result.Invalid = n
		default:
			// The admin total includes historical states, while vendor totals cover the displayed states.
			if vendorID != nil {
				continue
			}
		}
		result.Total += n
	}
	return result, rows.Err()
}

func (r *onboardingReportRepository) ListLogs(ctx context.Context, vendorID *int64, q service.OnboardingLogsQuery) ([]service.OnboardingLog, int64, error) {
	const filter = ` FROM onboarding_logs WHERE ($1::bigint IS NULL OR vendor_id=$1)
       AND ($2::bigint IS NULL OR rule_id=$2)`
	var total int64
	if err := r.db.QueryRowContext(ctx, "SELECT COUNT(*)"+filter, vendorID, q.RuleID).Scan(&total); err != nil {
		return nil, 0, err
	}
	if q.Limit <= 0 {
		q.Limit = 50
	}
	rows, err := r.db.QueryContext(ctx, `SELECT id, rule_id, queue_item_id, session_key_prefix, status, detail, account_id,
        created_at, CASE WHEN $1::bigint IS NOT NULL THEN vendor_id END`+filter+
		` ORDER BY created_at DESC LIMIT $3 OFFSET $4`, vendorID, q.RuleID, q.Limit, q.Offset)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()
	result := make([]service.OnboardingLog, 0)
	for rows.Next() {
		var v service.OnboardingLog
		if err := rows.Scan(&v.ID, &v.RuleID, &v.QueueItemID, &v.SessionKeyPrefix, &v.Status, &v.Detail, &v.AccountID, &v.CreatedAt, &v.VendorID); err != nil {
			return nil, 0, err
		}
		result = append(result, v)
	}
	return result, total, rows.Err()
}

func (r *onboardingReportRepository) WorkerEnabled(ctx context.Context) bool {
	var value string
	err := r.db.QueryRowContext(ctx, `SELECT value FROM settings WHERE key='onboarding_worker_enabled'`).Scan(&value)
	return err == nil && value == "true"
}
