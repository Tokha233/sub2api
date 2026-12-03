package repository

import (
	"context"
	"database/sql"
	"errors"
	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"time"
)

type claudeOpenAIModelMappingRepository struct{ db *sql.DB }

func NewClaudeOpenAIModelMappingRepository(db *sql.DB) service.ClaudeOpenAIModelMappingRepository {
	return &claudeOpenAIModelMappingRepository{db: db}
}
func readModelAlias(row interface{ Scan(...any) error }) (*model.ClaudeOpenAIModelMapping, error) {
	var m model.ClaudeOpenAIModelMapping
	err := row.Scan(&m.ID, &m.DownstreamModelPrefix, &m.UpstreamModel, &m.AccountType, &m.Effort, &m.Enabled, &m.CreatedAt, &m.UpdatedAt)
	if err != nil {
		return nil, err
	}
	return &m, nil
}
func (r *claudeOpenAIModelMappingRepository) List(ctx context.Context) ([]*model.ClaudeOpenAIModelMapping, error) {
	rows, err := r.db.QueryContext(ctx, `
		SELECT id, downstream_model_prefix, upstream_model, account_type, effort, enabled, created_at, updated_at
		FROM claude_openai_model_mappings
		ORDER BY id ASC
	`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	result := make([]*model.ClaudeOpenAIModelMapping, 0)
	for rows.Next() {
		m, err := readModelAlias(rows)
		if err != nil {
			return nil, err
		}
		result = append(result, m)
	}
	return result, rows.Err()
}
func (r *claudeOpenAIModelMappingRepository) GetByID(ctx context.Context, id int64) (*model.ClaudeOpenAIModelMapping, error) {
	m, err := readModelAlias(r.db.QueryRowContext(ctx, `
		SELECT id, downstream_model_prefix, upstream_model, account_type, effort, enabled, created_at, updated_at
		FROM claude_openai_model_mappings WHERE id=$1
	`, id))
	if errors.Is(err, sql.ErrNoRows) {
		return nil, nil
	}
	return m, err
}
func (r *claudeOpenAIModelMappingRepository) Create(ctx context.Context, m *model.ClaudeOpenAIModelMapping) error {
	return r.db.QueryRowContext(ctx, `
		INSERT INTO claude_openai_model_mappings
			(downstream_model_prefix, upstream_model, account_type, effort, enabled, created_at, updated_at)
		VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
		RETURNING id, created_at, updated_at
	`, m.DownstreamModelPrefix, m.UpstreamModel, m.AccountType, m.Effort, m.Enabled).Scan(&m.ID, &m.CreatedAt, &m.UpdatedAt)
}
func (r *claudeOpenAIModelMappingRepository) Update(ctx context.Context, m *model.ClaudeOpenAIModelMapping) error {
	m.UpdatedAt = time.Now()
	_, err := r.db.ExecContext(ctx, `
		UPDATE claude_openai_model_mappings
		SET downstream_model_prefix=$1, upstream_model=$2, account_type=$3, effort=$4, enabled=$5, updated_at=$6
		WHERE id=$7
	`, m.DownstreamModelPrefix, m.UpstreamModel, m.AccountType, m.Effort, m.Enabled, m.UpdatedAt, m.ID)
	return err
}
func (r *claudeOpenAIModelMappingRepository) Delete(ctx context.Context, id int64) error {
	_, err := r.db.ExecContext(ctx, `DELETE FROM claude_openai_model_mappings WHERE id=$1`, id)
	return err
}
