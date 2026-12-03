package model

import "time"

type AccountPoolSummary struct {
	Total                              int        `json:"total"`
	Available                          int        `json:"available"`
	Cooling                            int        `json:"cooling"`
	Error                              int        `json:"error"`
	CurrentConcurrency                 int        `json:"current_concurrency"`
	ConcurrencyAvailable               bool       `json:"concurrency_available"`
	CurrentRPM                         *int       `json:"current_rpm"`
	RPMAvailable                       bool       `json:"rpm_available"`
	RPMWindow                          string     `json:"rpm_window"`
	RPMWindowStartedAt                 time.Time  `json:"rpm_window_started_at"`
	RPMWindowEndsAt                    time.Time  `json:"rpm_window_ends_at"`
	RPMObservedAt                      time.Time  `json:"rpm_observed_at"`
	SuccessCount24h                    int64      `json:"success_count_24h"`
	FailureCount24h                    int64      `json:"failure_count_24h"`
	SuccessRate24h                     *float64   `json:"success_rate_24h"`
	TodayCostTotal                     float64    `json:"today_cost_total"`
	Last7dCostTotal                    float64    `json:"last7d_cost_total"`
	TodayCostIncludingZeroOutputTotal  float64    `json:"today_cost_including_zero_output_total"`
	Last7dCostIncludingZeroOutputTotal float64    `json:"last7d_cost_including_zero_output_total"`
	UsageAvailable                     bool       `json:"usage_available"`
	UsageObservedAt                    *time.Time `json:"usage_observed_at,omitempty"`
	DailyQuotaTotal                    float64    `json:"daily_quota_total"`
	WeeklyQuotaTotal                   float64    `json:"weekly_quota_total"`
}

func (s *AccountPoolSummary) SetRPMWindow(observed time.Time) {
	s.RPMWindow = "current_minute"
	s.RPMObservedAt = observed
	s.RPMWindowStartedAt = observed.Truncate(time.Minute)
	s.RPMWindowEndsAt = s.RPMWindowStartedAt.Add(time.Minute)
}

func (s *AccountPoolSummary) SetSuccessRate() {
	if total := s.SuccessCount24h + s.FailureCount24h; total > 0 {
		rate := float64(s.SuccessCount24h) * 100 / float64(total)
		s.SuccessRate24h = &rate
	}
}
