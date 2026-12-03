package model

type VendorManagedGroup struct {
	ID                      int64   `json:"id"`
	Name                    string  `json:"name"`
	Description             string  `json:"description,omitempty"`
	Platform                string  `json:"platform,omitempty"`
	RPMLimit                int     `json:"rpm_limit"`
	RateMultiplier          float64 `json:"rate_multiplier"`
	SubscriptionType        string  `json:"subscription_type,omitempty"`
	Exclusive               bool    `json:"exclusive"`
	VendorAssignable        bool    `json:"vendor_assignable"`
	AccountCount            int64   `json:"account_count"`
	ActiveAccountCount      int64   `json:"active_account_count"`
	RateLimitedAccountCount int64   `json:"rate_limited_account_count"`
	Status                  string  `json:"status,omitempty"`
	Owned                   bool    `json:"owned"`
	ReadOnly                bool    `json:"read_only"`
}
