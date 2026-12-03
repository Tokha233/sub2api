package service

import (
	"github.com/Wei-Shaw/sub2api/internal/model"
	"testing"
)

func TestPolicyTemplateLegacyHydration(t *testing.T) {
	rpm := 33
	row := model.PolicyTemplate{BaseRPM: &rpm}
	exposeTemplate(&row)
	if row.Policy.AccountType != "max" || row.Policy.MaxRPM != 33 || row.Policy.MaxTPM != 8000000 || row.Type != "custom" {
		t.Fatalf("legacy template: %+v", row)
	}
	row.Policy = model.PolicyTemplatePolicy{AccountType: "team", MaxDailyCost: 8}
	exposeTemplate(&row)
	if *row.BaseRPM != 0 || row.Policy.MaxDailyCost != 8 {
		t.Fatalf("JSON policy: %+v", row.Policy)
	}
}
func TestPolicyTemplateBillingOptionDefaults(t *testing.T) {
	row := model.PolicyTemplate{AccountOptions: map[string]any{"billing": map[string]any{"maxCreditTokens": 100}}}
	exposeTemplate(&row)
	billing := row.AccountOptions["billing"].(map[string]any)
	if billing["maxCreditTokens"] != 100 || billing["maxCreditsPerSwitch"] != 1 || billing["minCacheCreationTokens"] != 10000 || billing["accountSwitchCacheCredit"] != false {
		t.Fatal(billing)
	}
	row.AccountOptions["billing"] = nil
	exposeTemplate(&row)
	if row.AccountOptions["billing"] != nil {
		t.Fatal("stored explicit null changed")
	}
}
