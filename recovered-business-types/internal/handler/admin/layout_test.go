package admin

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
		"AdminPaymentOrderResult":             reflect.TypeOf(AdminPaymentOrderResult{}),
		"DashboardAggregationBackfillRequest": reflect.TypeOf(DashboardAggregationBackfillRequest{}),
		"ResetSubscriptionQuotaRequest":       reflect.TypeOf(ResetSubscriptionQuotaRequest{}),
		"UpdateBalanceRequest":                reflect.TypeOf(UpdateBalanceRequest{}),
		"accountStatsPricingRuleRequest":      reflect.TypeOf(accountStatsPricingRuleRequest{}),
		"accountStatsPricingRuleResponse":     reflect.TypeOf(accountStatsPricingRuleResponse{}),
		"accountWindowCostSnapshot":           reflect.TypeOf(accountWindowCostSnapshot{}),
		"channelModelPricingRequest":          reflect.TypeOf(channelModelPricingRequest{}),
		"channelModelPricingResponse":         reflect.TypeOf(channelModelPricingResponse{}),
		"channelTimePricingPeriodRequest":     reflect.TypeOf(channelTimePricingPeriodRequest{}),
		"channelTimePricingPeriodResponse":    reflect.TypeOf(channelTimePricingPeriodResponse{}),
		"channelTimePricingRequest":           reflect.TypeOf(channelTimePricingRequest{}),
		"channelTimePricingResponse":          reflect.TypeOf(channelTimePricingResponse{}),
		"opsAlertRuleValidatedInput":          reflect.TypeOf(opsAlertRuleValidatedInput{}),
		"pricingIntervalRequest":              reflect.TypeOf(pricingIntervalRequest{}),
		"pricingIntervalResponse":             reflect.TypeOf(pricingIntervalResponse{}),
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
