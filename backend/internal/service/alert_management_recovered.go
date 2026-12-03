package service

import (
	"context"
	"errors"
	"net/http"

	"github.com/Wei-Shaw/sub2api/internal/config"
	"github.com/Wei-Shaw/sub2api/internal/model"
)

type AlertWebhookRepository interface {
	ListChannels(context.Context) ([]*model.AlertWebhookChannel, error)
	GetChannelByID(context.Context, int64) (*model.AlertWebhookChannel, error)
	CreateChannel(context.Context, *model.AlertWebhookChannel) error
	UpdateChannel(context.Context, *model.AlertWebhookChannel) error
	DeleteChannel(context.Context, int64) error
	ListRules(context.Context) ([]*model.AlertRule, error)
	GetRuleByID(context.Context, int64) (*model.AlertRule, error)
	CreateRule(context.Context, *model.AlertRule) error
	UpdateRule(context.Context, *model.AlertRule) error
	DeleteRule(context.Context, int64) error
	CreateDeliveryLog(context.Context, *model.AlertDeliveryLog) error
	ListDeliveryLogs(context.Context, model.AlertDeliveryLogFilter) ([]*model.AlertDeliveryLog, int64, error)
}
type AlertWebhookService struct {
	repo   AlertWebhookRepository
	client *http.Client
	policy config.URLAllowlistConfig
}

func NewAlertWebhookService(repo AlertWebhookRepository) *AlertWebhookService {
	return ProvideAlertWebhookService(repo, nil)
}
func (s *AlertWebhookService) ListDeliveryLogs(ctx context.Context, f model.AlertDeliveryLogFilter) ([]*model.AlertDeliveryLog, int64, error) {
	return s.repo.ListDeliveryLogs(ctx, f)
}
func (s *AlertWebhookService) CreateChannel(ctx context.Context, v *model.AlertWebhookChannel) error {
	if v.Name == "" {
		return errors.New("name is required")
	}
	if v.URL == "" {
		return errors.New("url is required")
	}
	if v.Type == "" {
		v.Type = "custom"
	}
	if v.HeadersJSON == nil {
		v.HeadersJSON = map[string]string{}
	}
	return s.repo.CreateChannel(ctx, v)
}
func (s *AlertWebhookService) UpdateChannel(ctx context.Context, v *model.AlertWebhookChannel) error {
	if v.Name == "" {
		return errors.New("name is required")
	}
	if v.URL == "" {
		return errors.New("url is required")
	}
	if v.HeadersJSON == nil {
		v.HeadersJSON = map[string]string{}
	}
	return s.repo.UpdateChannel(ctx, v)
}
func (s *AlertWebhookService) ListChannels(ctx context.Context) ([]*model.AlertWebhookChannel, error) {
	return s.repo.ListChannels(ctx)
}
func (s *AlertWebhookService) GetChannelByID(ctx context.Context, id int64) (*model.AlertWebhookChannel, error) {
	return s.repo.GetChannelByID(ctx, id)
}
func (s *AlertWebhookService) DeleteChannel(ctx context.Context, id int64) error {
	return s.repo.DeleteChannel(ctx, id)
}
func (s *AlertWebhookService) CreateRule(ctx context.Context, v *model.AlertRule) error {
	if v.Name == "" {
		return errors.New("name is required")
	}
	if v.Type == "" {
		return errors.New("type is required")
	}
	if v.WindowSecs <= 0 {
		v.WindowSecs = 300
	}
	if v.CooldownSecs <= 0 {
		v.CooldownSecs = 3600
	}
	if v.ChannelIDs == nil {
		v.ChannelIDs = []int64{}
	}
	return s.repo.CreateRule(ctx, v)
}
func (s *AlertWebhookService) UpdateRule(ctx context.Context, v *model.AlertRule) error {
	if v.Name == "" {
		return errors.New("name is required")
	}
	if v.ChannelIDs == nil {
		v.ChannelIDs = []int64{}
	}
	return s.repo.UpdateRule(ctx, v)
}
func (s *AlertWebhookService) ListRules(ctx context.Context) ([]*model.AlertRule, error) {
	return s.repo.ListRules(ctx)
}
func (s *AlertWebhookService) GetRuleByID(ctx context.Context, id int64) (*model.AlertRule, error) {
	return s.repo.GetRuleByID(ctx, id)
}
func (s *AlertWebhookService) DeleteRule(ctx context.Context, id int64) error {
	return s.repo.DeleteRule(ctx, id)
}
