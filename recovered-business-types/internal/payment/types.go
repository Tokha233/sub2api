// Reconstructed from the deployed linux/amd64 Go type descriptors.
package payment

import (
	"time"
)

type ChannelLimits struct {
	DailyLimit float64 "json:\"dailyLimit,omitempty\""
	SingleMin  float64 "json:\"singleMin,omitempty\""
	SingleMax  float64 "json:\"singleMax,omitempty\""
}

type CreatePaymentRequest struct {
	OrderID               string
	Amount                string
	PaymentType           string
	Subject               string
	NotifyURL             string
	ReturnURL             string
	OpenID                string
	ClientIP              string
	IsMobile              bool
	AlipayMobilePrecreate bool
	InstanceSubMethods    string
}

type InstanceSelection struct {
	InstanceID     string
	ProviderKey    string
	Config         map[string]string
	SupportedTypes string
	PaymentMode    string
}

type PaymentNotification struct {
	TradeNo  string
	OrderID  string
	Amount   float64
	Status   string
	RawData  string
	Metadata map[string]string
}

type QueryOrderResponse struct {
	TradeNo  string
	Status   string
	Amount   float64
	PaidAt   string
	Metadata map[string]string
}

type RefundQueryRequest struct {
	TradeNo     string
	OrderID     string
	RefundID    string
	Amount      string
	RequestedAt time.Time
}

type RefundRequest struct {
	TradeNo string
	OrderID string
	Amount  string
	Reason  string
}

type RefundResponse struct {
	RefundID string
	Status   string
}

type WechatJSAPIPayload struct {
	AppID     string "json:\"appId,omitempty\""
	TimeStamp string "json:\"timeStamp,omitempty\""
	NonceStr  string "json:\"nonceStr,omitempty\""
	Package   string "json:\"package,omitempty\""
	SignType  string "json:\"signType,omitempty\""
	PaySign   string "json:\"paySign,omitempty\""
}

type paymentCurrencyAmountUnit struct {
	apiMinorUnit      int
	maxFractionDigits int
}

type row struct {
	InstanceID string  "json:\"provider_instance_id\""
	Sum        float64 "json:\"sum\""
}
