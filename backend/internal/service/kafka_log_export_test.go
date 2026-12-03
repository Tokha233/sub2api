package service

import (
	"context"
	"testing"

	"github.com/stretchr/testify/require"
)

func TestKafkaExportLegacyReadKeepsDefaultCaptureAndClearsCredentialFlags(t *testing.T) {
	repo := newRuntimeSettingRepoStub()
	repo.values[SettingKeyKafkaLogExport] = `{"generation":9,"scopes":null,"brokers":null,"capture":{"extra":true},"sasl":{"credentials_readable":true,"password_configured":true},"encryption_ready":true}`
	svc := &OpsService{settingRepo: repo}
	cfg, err := svc.GetKafkaLogExportConfig(context.Background())
	require.NoError(t, err)
	require.Equal(t, 9, cfg.Generation)
	require.Equal(t, []string{}, cfg.Brokers)
	require.Equal(t, map[string]bool{}, cfg.Scopes)
	require.Equal(t, "key_fields", cfg.Capture["profile"])
	require.Equal(t, true, cfg.Capture["extra"])
	require.False(t, cfg.EncryptionReady)
	require.False(t, cfg.SASL.PasswordConfigured)
	require.False(t, cfg.SASL.CredentialsReadable)
}

func TestKafkaExportRequiresAtomicStorage(t *testing.T) {
	repo := newRuntimeSettingRepoStub()
	svc := &OpsService{settingRepo: repo}
	_, err := svc.UpdateKafkaLogExportConfig(context.Background(), KafkaLogExportConfig{Generation: 1})
	require.EqualError(t, err, "atomic Kafka config storage is unavailable")
	require.Zero(t, repo.setCalls)
	require.Empty(t, repo.values)
}

func TestKafkaExportValidatesEnabledConfigBeforeGeneration(t *testing.T) {
	svc := &OpsService{settingRepo: newRuntimeSettingRepoStub()}
	_, err := svc.UpdateKafkaLogExportConfig(context.Background(), KafkaLogExportConfig{Enabled: true})
	require.EqualError(t, err, "enabled Kafka export requires brokers and topic")
	_, err = svc.UpdateKafkaLogExportConfig(context.Background(), KafkaLogExportConfig{})
	require.ErrorIs(t, err, ErrKafkaConfigConflict)
}
