package model

import "github.com/Wei-Shaw/sub2api/internal/pkg/usagestats"

type VendorDashboardUsageStats struct {
	usagestats.DashboardStats
	TotalCostIncludingZeroOutput        float64 `json:"total_cost_including_zero_output"`
	TotalActualCostIncludingZeroOutput  float64 `json:"total_actual_cost_including_zero_output"`
	TotalAccountCostIncludingZeroOutput float64 `json:"total_account_cost_including_zero_output"`
	TodayCostIncludingZeroOutput        float64 `json:"today_cost_including_zero_output"`
	TodayActualCostIncludingZeroOutput  float64 `json:"today_actual_cost_including_zero_output"`
	TodayAccountCostIncludingZeroOutput float64 `json:"today_account_cost_including_zero_output"`
}
