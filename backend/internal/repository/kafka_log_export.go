package repository

import (
	"context"

	"github.com/Wei-Shaw/sub2api/internal/service"
)

// CompareAndSetKafkaLogExportConfig checks the generation in the same statement that stores the replacement.
// An absent row can only be initialized from the default generation.
func (r *settingRepository) CompareAndSetKafkaLogExportConfig(ctx context.Context, expected int, value string) (bool, error) {
	const matchesGeneration = `COALESCE(NULLIF(BTRIM(settings.value, E' \t\n\r\f\013'), '')::jsonb ->> 'generation', '1')::bigint = $3`
	query := `UPDATE settings SET value = $2, updated_at = NOW() WHERE key = $1 AND ` + matchesGeneration
	if expected == 1 {
		query = `INSERT INTO settings (key, value, updated_at) VALUES ($1, $2, NOW())
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = EXCLUDED.updated_at
    WHERE ` + matchesGeneration
	}
	res, err := clientFromContext(ctx, r.client).ExecContext(ctx, query, service.SettingKeyKafkaLogExport, value, expected)
	if err != nil {
		return false, err
	}
	n, err := res.RowsAffected()
	return n == 1, err
}
