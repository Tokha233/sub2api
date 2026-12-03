package service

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
		"AccountBillingSettingsUpdate":       reflect.TypeOf(AccountBillingSettingsUpdate{}),
		"AccountLifecycleAnalyticsRow":       reflect.TypeOf(AccountLifecycleAnalyticsRow{}),
		"AccountLifecycleCostBand":           reflect.TypeOf(AccountLifecycleCostBand{}),
		"AccountLifecycleGroupRef":           reflect.TypeOf(AccountLifecycleGroupRef{}),
		"AccountLifecycleGroupStat":          reflect.TypeOf(AccountLifecycleGroupStat{}),
		"AccountLifecycleSurvivalBand":       reflect.TypeOf(AccountLifecycleSurvivalBand{}),
		"AccountLifecycleVendorStat":         reflect.TypeOf(AccountLifecycleVendorStat{}),
		"AccountTotalCosts":                  reflect.TypeOf(AccountTotalCosts{}),
		"BalanceChange":                      reflect.TypeOf(BalanceChange{}),
		"BatchImageBalanceHoldResult":        reflect.TypeOf(BatchImageBalanceHoldResult{}),
		"BatchImagePricingSnapshot":          reflect.TypeOf(BatchImagePricingSnapshot{}),
		"BillingGroupInfo":                   reflect.TypeOf(BillingGroupInfo{}),
		"CNProviderBalanceEntry":             reflect.TypeOf(CNProviderBalanceEntry{}),
		"CNProviderBalanceResult":            reflect.TypeOf(CNProviderBalanceResult{}),
		"ChannelTimePricing":                 reflect.TypeOf(ChannelTimePricing{}),
		"ChannelTimePricingPeriod":           reflect.TypeOf(ChannelTimePricingPeriod{}),
		"ContextPricingTier":                 reflect.TypeOf(ContextPricingTier{}),
		"CostBreakdown":                      reflect.TypeOf(CostBreakdown{}),
		"GroupModelCapacity":                 reflect.TypeOf(GroupModelCapacity{}),
		"NotificationEmailEventInfo":         reflect.TypeOf(NotificationEmailEventInfo{}),
		"NotificationEmailPreview":           reflect.TypeOf(NotificationEmailPreview{}),
		"NotificationEmailPreviewInput":      reflect.TypeOf(NotificationEmailPreviewInput{}),
		"NotificationEmailSendInput":         reflect.TypeOf(NotificationEmailSendInput{}),
		"NotificationEmailTemplate":          reflect.TypeOf(NotificationEmailTemplate{}),
		"NotificationEmailUnsubscribeResult": reflect.TypeOf(NotificationEmailUnsubscribeResult{}),
		"OpsAlertEvent":                      reflect.TypeOf(OpsAlertEvent{}),
		"OpsAlertEventFilter":                reflect.TypeOf(OpsAlertEventFilter{}),
		"OpsAlertRule":                       reflect.TypeOf(OpsAlertRule{}),
		"OpsAlertSilence":                    reflect.TypeOf(OpsAlertSilence{}),
		"OpsAlertSilenceEntry":               reflect.TypeOf(OpsAlertSilenceEntry{}),
		"OpsAlertSilencingSettings":          reflect.TypeOf(OpsAlertSilencingSettings{}),
		"OpsEmailAlertConfig":                reflect.TypeOf(OpsEmailAlertConfig{}),
		"PaymentConfig":                      reflect.TypeOf(PaymentConfig{}),
		"PlazaOfficialPricing":               reflect.TypeOf(PlazaOfficialPricing{}),
		"PricingInterval":                    reflect.TypeOf(PricingInterval{}),
		"PricingSnapshot":                    reflect.TypeOf(PricingSnapshot{}),
		"PricingSnapshotRates":               reflect.TypeOf(PricingSnapshotRates{}),
		"RechargeBonusTier":                  reflect.TypeOf(RechargeBonusTier{}),
		"TimePricingPeriod":                  reflect.TypeOf(TimePricingPeriod{}),
		"TimePricingSchedule":                reflect.TypeOf(TimePricingSchedule{}),
		"UpdatePaymentConfigRequest":         reflect.TypeOf(UpdatePaymentConfigRequest{}),
		"UsageBillingLaneStats":              reflect.TypeOf(UsageBillingLaneStats{}),
		"WeChatPaymentResumeClaims":          reflect.TypeOf(WeChatPaymentResumeClaims{}),
		"notificationEmailOfficialTemplate":  reflect.TypeOf(notificationEmailOfficialTemplate{}),
		"notificationEmailStoredTemplate":    reflect.TypeOf(notificationEmailStoredTemplate{}),
		"notificationEmailUnsubscribeClaims": reflect.TypeOf(notificationEmailUnsubscribeClaims{}),
		"opsAlertRuleState":                  reflect.TypeOf(opsAlertRuleState{}),
		"paymentFulfillmentLease":            reflect.TypeOf(paymentFulfillmentLease{}),
		"paymentOrderProviderSnapshot":       reflect.TypeOf(paymentOrderProviderSnapshot{}),
		"refundPendingAuditDetail":           reflect.TypeOf(refundPendingAuditDetail{}),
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
