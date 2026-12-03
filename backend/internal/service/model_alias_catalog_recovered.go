package service

import (
	"context"
	"fmt"
	"github.com/Wei-Shaw/sub2api/internal/model"
)

type CreateMappingRequest struct {
	DownstreamModelPrefix string `json:"downstream_model_prefix"`
	UpstreamModel         string `json:"upstream_model"`
	AccountType           string `json:"account_type"`
	Effort                string `json:"effort"`
	Enabled               bool   `json:"enabled"`
}
type UpdateMappingRequest struct {
	DownstreamModelPrefix *string `json:"downstream_model_prefix"`
	UpstreamModel         *string `json:"upstream_model"`
	AccountType           *string `json:"account_type"`
	Effort                *string `json:"effort"`
	Enabled               *bool   `json:"enabled"`
}

type ClaudeOpenAIModelMappingRepository interface {
	List(context.Context) ([]*model.ClaudeOpenAIModelMapping, error)
	GetByID(context.Context, int64) (*model.ClaudeOpenAIModelMapping, error)
	Create(context.Context, *model.ClaudeOpenAIModelMapping) error
	Update(context.Context, *model.ClaudeOpenAIModelMapping) error
	Delete(context.Context, int64) error
}
type ClaudeOpenAIModelMappingService struct {
	repo ClaudeOpenAIModelMappingRepository
}

func NewClaudeOpenAIModelMappingService(repo ClaudeOpenAIModelMappingRepository) *ClaudeOpenAIModelMappingService {
	return &ClaudeOpenAIModelMappingService{repo: repo}
}
func (s *ClaudeOpenAIModelMappingService) ListMappings(ctx context.Context) ([]*model.ClaudeOpenAIModelMapping, error) {
	return s.repo.List(ctx)
}
func (s *ClaudeOpenAIModelMappingService) DeleteMapping(ctx context.Context, id int64) error {
	return s.repo.Delete(ctx, id)
}
func (s *ClaudeOpenAIModelMappingService) CreateMapping(ctx context.Context, in CreateMappingRequest) (*model.ClaudeOpenAIModelMapping, error) {
	if in.DownstreamModelPrefix == "" || in.UpstreamModel == "" {
		return nil, fmt.Errorf("downstream_model_prefix and upstream_model are required")
	}
	if in.AccountType == "" {
		in.AccountType = "oauth"
	}
	row := &model.ClaudeOpenAIModelMapping{DownstreamModelPrefix: in.DownstreamModelPrefix, UpstreamModel: in.UpstreamModel, AccountType: in.AccountType, Effort: in.Effort, Enabled: in.Enabled}
	if err := s.repo.Create(ctx, row); err != nil {
		return nil, err
	}
	return row, nil
}
func (s *ClaudeOpenAIModelMappingService) UpdateMapping(ctx context.Context, id int64, in UpdateMappingRequest) (*model.ClaudeOpenAIModelMapping, error) {
	row, err := s.repo.GetByID(ctx, id)
	if err != nil {
		return nil, err
	}
	if row == nil {
		return nil, fmt.Errorf("mapping not found")
	}
	if in.DownstreamModelPrefix != nil {
		row.DownstreamModelPrefix = *in.DownstreamModelPrefix
	}
	if in.UpstreamModel != nil {
		row.UpstreamModel = *in.UpstreamModel
	}
	if in.AccountType != nil {
		row.AccountType = *in.AccountType
	}
	if in.Effort != nil {
		row.Effort = *in.Effort
	}
	if in.Enabled != nil {
		row.Enabled = *in.Enabled
	}

	if err = s.repo.Update(ctx, row); err != nil {
		return nil, err
	}
	return row, nil
}
