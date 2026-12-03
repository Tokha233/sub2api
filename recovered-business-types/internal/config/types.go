// Reconstructed from the deployed linux/amd64 Go type descriptors.
package config

type DashboardAggregationConfig struct {
	Enabled         bool                                "mapstructure:\"enabled\""
	IntervalSeconds int                                 "mapstructure:\"interval_seconds\""
	LookbackSeconds int                                 "mapstructure:\"lookback_seconds\""
	BackfillEnabled bool                                "mapstructure:\"backfill_enabled\""
	BackfillMaxDays int                                 "mapstructure:\"backfill_max_days\""
	Retention       DashboardAggregationRetentionConfig "mapstructure:\"retention\""
	RecomputeDays   int                                 "mapstructure:\"recompute_days\""
}

type DashboardAggregationRetentionConfig struct {
	UsageLogsDays         int "mapstructure:\"usage_logs_days\""
	UsageBillingDedupDays int "mapstructure:\"usage_billing_dedup_days\""
	HourlyDays            int "mapstructure:\"hourly_days\""
	DailyDays             int "mapstructure:\"daily_days\""
}

type PricingConfig struct {
	RemoteURL                string "mapstructure:\"remote_url\""
	HashURL                  string "mapstructure:\"hash_url\""
	DataDir                  string "mapstructure:\"data_dir\""
	FallbackFile             string "mapstructure:\"fallback_file\""
	OverrideFile             string "mapstructure:\"override_file\""
	UpdateIntervalHours      int    "mapstructure:\"update_interval_hours\""
	HashCheckIntervalMinutes int    "mapstructure:\"hash_check_interval_minutes\""
}
