package config

import (
	"encoding/json"
	"os"
	"reflect"
	"testing"
)

func TestOriginalBusinessLayouts(t *testing.T) {
	type field struct {
		Name   string
		Offset uintptr
		Tag    string
		Type   string
	}
	type layout struct {
		Size   uintptr
		Fields []field
	}
	data, err := os.ReadFile("layout.json")
	if err != nil {
		t.Fatal(err)
	}
	var original map[string]layout
	if err = json.Unmarshal(data, &original); err != nil {
		t.Fatal(err)
	}
	types := map[string]reflect.Type{
		"DashboardAggregationConfig":          reflect.TypeOf(DashboardAggregationConfig{}),
		"DashboardAggregationRetentionConfig": reflect.TypeOf(DashboardAggregationRetentionConfig{}),
		"PricingConfig":                       reflect.TypeOf(PricingConfig{}),
	}
	if len(types) != len(original) {
		t.Fatalf("type count %d, expected %d", len(types), len(original))
	}
	for name, typ := range types {
		t.Run(name, func(t *testing.T) {
			spec := original[name]
			if typ.Size() != spec.Size || typ.NumField() != len(spec.Fields) {
				t.Fatalf("structure size or field count for %s", name)
			}
			for i, want := range spec.Fields {
				got := typ.Field(i)
				if got.Name != want.Name || got.Offset != want.Offset || string(got.Tag) != want.Tag || got.Type.String() != want.Type {
					t.Errorf("%s field %d: got %s, %d, %q, %s; expected %+v", name, i, got.Name, got.Offset, got.Tag, got.Type, want)
				}
			}
		})
	}
}
