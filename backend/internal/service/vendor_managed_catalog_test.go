package service

import (
	"reflect"
	"testing"
)

func TestVendorCatalogNestedCredentialProjection(t *testing.T) {
	const marker = "synthetic-value"
	input := map[string]any{
		"model_mapping": map[string]any{
			"visible": "model-a",
			"rules":   []any{map[string]any{" Access_Token ": marker, "clearTextPassword": marker, "enabled": true}},
		},
		"openai_capabilities": []any{map[string]any{"authorization": marker, "client_secret": marker, "formats": []any{"text"}}},
	}
	RedactVendorNestedSettings(input)
	want := map[string]any{
		"model_mapping":       map[string]any{"visible": "model-a", "rules": []any{map[string]any{"enabled": true}}},
		"openai_capabilities": []any{map[string]any{"formats": []any{"text"}}},
	}
	if !reflect.DeepEqual(input, want) {
		t.Fatalf("unexpected projected fields: %#v", input)
	}
}
