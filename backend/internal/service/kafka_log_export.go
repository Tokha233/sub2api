package service

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net"
	"strings"
)

const SettingKeyKafkaLogExport = "ops_log_export_kafka"

var ErrKafkaConfigConflict = errors.New("Kafka log export configuration changed; reload before saving")

type KafkaLogExportSASL struct {
	Enabled             bool   `json:"enabled"`
	Mechanism           string `json:"mechanism"`
	Username            string `json:"username"`
	CredentialsReadable bool   `json:"credentials_readable"`
	PasswordConfigured  bool   `json:"password_configured"`
}

type KafkaLogExportConfig struct {
	Generation      int                `json:"generation"`
	Enabled         bool               `json:"enabled"`
	Brokers         []string           `json:"brokers"`
	Topic           string             `json:"topic"`
	TLSEnabled      bool               `json:"tls_enabled"`
	SASL            KafkaLogExportSASL `json:"sasl"`
	Scopes          map[string]bool    `json:"scopes"`
	Capture         map[string]any     `json:"capture"`
	EncryptionReady bool               `json:"encryption_ready"`
}

func (cfg *KafkaLogExportConfig) clearCredentialStatus() {
	cfg.EncryptionReady = false
	cfg.SASL.CredentialsReadable = false
	cfg.SASL.PasswordConfigured = false
}

func (s *OpsService) GetKafkaLogExportConfig(ctx context.Context) (*KafkaLogExportConfig, error) {
	cfg := KafkaLogExportConfig{Generation: 1, Brokers: []string{}, SASL: KafkaLogExportSASL{Mechanism: "plain"},
		Scopes:  map[string]bool{"business": true, "auxiliary": false, "moderation": false},
		Capture: map[string]any{"profile": "key_fields", "fields": map[string]any{}},
	}
	raw, err := s.settingRepo.GetValue(ctx, SettingKeyKafkaLogExport)
	if errors.Is(err, ErrSettingNotFound) {
		return &cfg, nil
	}
	if err != nil {
		return nil, err
	}
	if strings.TrimSpace(raw) != "" {
		if err := json.Unmarshal([]byte(raw), &cfg); err != nil {
			return nil, fmt.Errorf("invalid Kafka log export config: %w", err)
		}
	}
	if cfg.Brokers == nil {
		cfg.Brokers = []string{}
	}
	if cfg.Scopes == nil {
		cfg.Scopes = map[string]bool{}
	}
	cfg.clearCredentialStatus()
	return &cfg, nil
}

func (cfg KafkaLogExportConfig) validate() error {
	if !cfg.Enabled {
		return nil
	}
	if len(cfg.Brokers) == 0 || strings.TrimSpace(cfg.Topic) == "" {
		return errors.New("enabled Kafka export requires brokers and topic")
	}
	for _, broker := range cfg.Brokers {
		if _, _, err := net.SplitHostPort(strings.TrimSpace(broker)); err != nil {
			return errors.New("broker must use host:port format")
		}
	}
	if strings.ContainsAny(cfg.Topic, " \t\r\n") {
		return errors.New("topic must not contain whitespace")
	}
	if cfg.SASL.Enabled {
		supported := cfg.SASL.Mechanism == "plain" || cfg.SASL.Mechanism == "scram-sha-256" || cfg.SASL.Mechanism == "scram-sha-512"
		if !supported || strings.TrimSpace(cfg.SASL.Username) == "" {
			return errors.New("SASL username and supported mechanism are required")
		}
	}
	return nil
}

func (s *OpsService) UpdateKafkaLogExportConfig(ctx context.Context, cfg KafkaLogExportConfig) (*KafkaLogExportConfig, error) {
	current, err := s.GetKafkaLogExportConfig(ctx)
	if err != nil {
		return nil, err
	}
	if err = cfg.validate(); err != nil {
		return nil, err
	}
	if cfg.Generation != current.Generation {
		return nil, ErrKafkaConfigConflict
	}
	cfg.Generation++
	cfg.clearCredentialStatus()
	data, err := json.Marshal(cfg)
	if err != nil {
		return nil, err
	}
	repo, ok := s.settingRepo.(interface {
		CompareAndSetKafkaLogExportConfig(context.Context, int, string) (bool, error)
	})
	if !ok {
		return nil, errors.New("atomic Kafka config storage is unavailable")
	}
	written, err := repo.CompareAndSetKafkaLogExportConfig(ctx, current.Generation, string(data))
	if err != nil {
		return nil, err
	}
	if !written {
		return nil, ErrKafkaConfigConflict
	}
	return &cfg, nil
}

func (s *OpsService) KafkaLogExportStatus(ctx context.Context) (map[string]any, error) {
	cfg, err := s.GetKafkaLogExportConfig(ctx)
	if err != nil {
		return nil, err
	}
	return map[string]any{
		"desired_generation": cfg.Generation, "enabled": cfg.Enabled, "active_generation": nil,
		"runtime_available": false, "protection_state": "not_connected", "reason": "Kafka delivery worker is not connected",
		"budget_bytes": nil, "capture_bytes": nil, "inflight_bytes": nil, "queue_bytes": nil,
	}, nil
}
