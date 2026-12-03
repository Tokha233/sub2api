package usagestats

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
		"AccountScope":                reflect.TypeOf(AccountScope{}),
		"AccountStats":                reflect.TypeOf(AccountStats{}),
		"AccountUsageHistory":         reflect.TypeOf(AccountUsageHistory{}),
		"BatchUserUsageStats":         reflect.TypeOf(BatchUserUsageStats{}),
		"DashboardAdminScopeOption":   reflect.TypeOf(DashboardAdminScopeOption{}),
		"DashboardScopeOption":        reflect.TypeOf(DashboardScopeOption{}),
		"DashboardScopeOptions":       reflect.TypeOf(DashboardScopeOptions{}),
		"DashboardStats":              reflect.TypeOf(DashboardStats{}),
		"EndpointStat":                reflect.TypeOf(EndpointStat{}),
		"GroupStat":                   reflect.TypeOf(GroupStat{}),
		"GroupUsageSummary":           reflect.TypeOf(GroupUsageSummary{}),
		"ModelStat":                   reflect.TypeOf(ModelStat{}),
		"PlatformDashboardStats":      reflect.TypeOf(PlatformDashboardStats{}),
		"PlatformUsage":               reflect.TypeOf(PlatformUsage{}),
		"TrendDataPoint":              reflect.TypeOf(TrendDataPoint{}),
		"UsageLogFilters":             reflect.TypeOf(UsageLogFilters{}),
		"UsageStats":                  reflect.TypeOf(UsageStats{}),
		"UserBreakdownDimension":      reflect.TypeOf(UserBreakdownDimension{}),
		"UserBreakdownItem":           reflect.TypeOf(UserBreakdownItem{}),
		"UserDashboardStats":          reflect.TypeOf(UserDashboardStats{}),
		"UserSpendingRankingItem":     reflect.TypeOf(UserSpendingRankingItem{}),
		"UserSpendingRankingResponse": reflect.TypeOf(UserSpendingRankingResponse{}),
		"UserUsageTrendPoint":         reflect.TypeOf(UserUsageTrendPoint{}),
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
