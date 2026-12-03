package service_test

import (
	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"testing"
)

func TestVendorEditCredentialPermission(t *testing.T) {
	policy := &model.VendorSelfServicePolicy{}
	note := "invoice reviewed"
	edit := service.VendorAccountEditInput{Notes: &note}
	if err := edit.Validate(policy); err != nil {
		t.Fatalf("metadata edit: %v", err)
	}
	edit.CredentialSettings = map[string]any{"base_url": "https://example.invalid/ledger"}
	if err := edit.Validate(policy); err == nil {
		t.Fatal("configuration change requires permission")
	}
	policy.CanUpdateCredentials = true
	if err := edit.Validate(policy); err != nil {
		t.Fatalf("authorized configuration edit: %v", err)
	}
}
