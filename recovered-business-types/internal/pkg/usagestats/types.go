// Reconstructed from the deployed linux/amd64 Go type descriptors.
package usagestats

import (
	"time"
)

type AccountScope struct {
	AdminID   int64 "json:\"admin_id\""
	VendorID  int64 "json:\"vendor_id\""
	AccountID int64 "json:\"account_id\""
}

type AccountStats struct {
	Requests                        int64   "json:\"requests\""
	Tokens                          int64   "json:\"tokens\""
	Cost                            float64 "json:\"cost\""
	StandardCost                    float64 "json:\"standard_cost\""
	UserCost                        float64 "json:\"user_cost\""
	CostIncludingZeroOutput         float64 "json:\"cost_including_zero_output\""
	StandardCostIncludingZeroOutput float64 "json:\"standard_cost_including_zero_output\""
	UserCostIncludingZeroOutput     float64 "json:\"user_cost_including_zero_output\""
}

type AccountUsageHistory struct {
	Date                            string  "json:\"date\""
	Label                           string  "json:\"label\""
	Requests                        int64   "json:\"requests\""
	Tokens                          int64   "json:\"tokens\""
	Cost                            float64 "json:\"cost\""
	StandardCost                    float64 "json:\"standard_cost\""
	ActualCost                      float64 "json:\"actual_cost\""
	UserCost                        float64 "json:\"user_cost\""
	CostIncludingZeroOutput         float64 "json:\"cost_including_zero_output\""
	StandardCostIncludingZeroOutput float64 "json:\"standard_cost_including_zero_output\""
	UserCostIncludingZeroOutput     float64 "json:\"user_cost_including_zero_output\""
}

type BatchUserUsageStats struct {
	UserID                             int64           "json:\"user_id\""
	TodayActualCost                    float64         "json:\"today_actual_cost\""
	TotalActualCost                    float64         "json:\"total_actual_cost\""
	TodayActualCostIncludingZeroOutput float64         "json:\"today_actual_cost_including_zero_output\""
	TotalActualCostIncludingZeroOutput float64         "json:\"total_actual_cost_including_zero_output\""
	ByPlatform                         []PlatformUsage "json:\"by_platform,omitempty\""
}

type DashboardAdminScopeOption struct {
	ID       int64  "json:\"id\""
	Username string "json:\"username\""
	Email    string "json:\"email\""
	Name     string "json:\"name\""
}

type DashboardScopeOption struct {
	ID   int64  "json:\"id\""
	Name string "json:\"name\""
}

type DashboardScopeOptions struct {
	Admins   []DashboardAdminScopeOption "json:\"admins\""
	Vendors  []DashboardScopeOption      "json:\"vendors\""
	Accounts []DashboardScopeOption      "json:\"accounts\""
}

type DashboardStats struct {
	TotalUsers                          int64   "json:\"total_users\""
	TodayNewUsers                       int64   "json:\"today_new_users\""
	ActiveUsers                         int64   "json:\"active_users\""
	HourlyActiveUsers                   int64   "json:\"hourly_active_users\""
	StatsUpdatedAt                      string  "json:\"stats_updated_at\""
	StatsStale                          bool    "json:\"stats_stale\""
	TotalAPIKeys                        int64   "json:\"total_api_keys\""
	ActiveAPIKeys                       int64   "json:\"active_api_keys\""
	TotalAccounts                       int64   "json:\"total_accounts\""
	NormalAccounts                      int64   "json:\"normal_accounts\""
	ErrorAccounts                       int64   "json:\"error_accounts\""
	RateLimitAccounts                   int64   "json:\"ratelimit_accounts\""
	OverloadAccounts                    int64   "json:\"overload_accounts\""
	TotalRequests                       int64   "json:\"total_requests\""
	TotalInputTokens                    int64   "json:\"total_input_tokens\""
	TotalOutputTokens                   int64   "json:\"total_output_tokens\""
	TotalCacheCreationTokens            int64   "json:\"total_cache_creation_tokens\""
	TotalCacheReadTokens                int64   "json:\"total_cache_read_tokens\""
	TotalTokens                         int64   "json:\"total_tokens\""
	TotalCost                           float64 "json:\"total_cost\""
	TotalActualCost                     float64 "json:\"total_actual_cost\""
	TotalAccountCost                    float64 "json:\"total_account_cost\""
	TotalCostIncludingZeroOutput        float64 "json:\"total_cost_including_zero_output\""
	TotalActualCostIncludingZeroOutput  float64 "json:\"total_actual_cost_including_zero_output\""
	TotalAccountCostIncludingZeroOutput float64 "json:\"total_account_cost_including_zero_output\""
	TodayRequests                       int64   "json:\"today_requests\""
	TodayInputTokens                    int64   "json:\"today_input_tokens\""
	TodayOutputTokens                   int64   "json:\"today_output_tokens\""
	TodayCacheCreationTokens            int64   "json:\"today_cache_creation_tokens\""
	TodayCacheReadTokens                int64   "json:\"today_cache_read_tokens\""
	TodayTokens                         int64   "json:\"today_tokens\""
	TodayCost                           float64 "json:\"today_cost\""
	TodayActualCost                     float64 "json:\"today_actual_cost\""
	TodayAccountCost                    float64 "json:\"today_account_cost\""
	TodayCostIncludingZeroOutput        float64 "json:\"today_cost_including_zero_output\""
	TodayActualCostIncludingZeroOutput  float64 "json:\"today_actual_cost_including_zero_output\""
	TodayAccountCostIncludingZeroOutput float64 "json:\"today_account_cost_including_zero_output\""
	AverageDurationMs                   float64 "json:\"average_duration_ms\""
	Rpm                                 int64   "json:\"rpm\""
	Tpm                                 int64   "json:\"tpm\""
}

type EndpointStat struct {
	Endpoint                      string  "json:\"endpoint\""
	Requests                      int64   "json:\"requests\""
	TotalTokens                   int64   "json:\"total_tokens\""
	Cost                          float64 "json:\"cost\""
	ActualCost                    float64 "json:\"actual_cost\""
	CostIncludingZeroOutput       float64 "json:\"cost_including_zero_output\""
	ActualCostIncludingZeroOutput float64 "json:\"actual_cost_including_zero_output\""
	AccountCost                   float64 "json:\"account_cost,omitempty\""
}

type GroupStat struct {
	GroupID                        int64   "json:\"group_id\""
	GroupName                      string  "json:\"group_name\""
	Requests                       int64   "json:\"requests\""
	TotalTokens                    int64   "json:\"total_tokens\""
	Cost                           float64 "json:\"cost\""
	ActualCost                     float64 "json:\"actual_cost\""
	AccountCost                    float64 "json:\"account_cost\""
	CostIncludingZeroOutput        float64 "json:\"cost_including_zero_output\""
	ActualCostIncludingZeroOutput  float64 "json:\"actual_cost_including_zero_output\""
	AccountCostIncludingZeroOutput float64 "json:\"account_cost_including_zero_output\""
}

type GroupUsageSummary struct {
	GroupID                          int64   "json:\"group_id\""
	TodayCost                        float64 "json:\"today_cost\""
	YesterdayCost                    float64 "json:\"yesterday_cost\""
	TotalCost                        float64 "json:\"total_cost\""
	TodayCostIncludingZeroOutput     float64 "json:\"today_cost_including_zero_output\""
	YesterdayCostIncludingZeroOutput float64 "json:\"yesterday_cost_including_zero_output\""
	TotalCostIncludingZeroOutput     float64 "json:\"total_cost_including_zero_output\""
}

type ModelStat struct {
	Model                          string  "json:\"model\""
	Requests                       int64   "json:\"requests\""
	InputTokens                    int64   "json:\"input_tokens\""
	OutputTokens                   int64   "json:\"output_tokens\""
	CacheCreationTokens            int64   "json:\"cache_creation_tokens\""
	CacheReadTokens                int64   "json:\"cache_read_tokens\""
	TotalTokens                    int64   "json:\"total_tokens\""
	Cost                           float64 "json:\"cost\""
	ActualCost                     float64 "json:\"actual_cost\""
	AccountCost                    float64 "json:\"account_cost\""
	CostIncludingZeroOutput        float64 "json:\"cost_including_zero_output\""
	ActualCostIncludingZeroOutput  float64 "json:\"actual_cost_including_zero_output\""
	AccountCostIncludingZeroOutput float64 "json:\"account_cost_including_zero_output\""
}

type PlatformDashboardStats struct {
	Platform                           string  "json:\"platform\""
	TotalRequests                      int64   "json:\"total_requests\""
	TotalTokens                        int64   "json:\"total_tokens\""
	TotalActualCost                    float64 "json:\"total_actual_cost\""
	TotalActualCostIncludingZeroOutput float64 "json:\"total_actual_cost_including_zero_output\""
	TodayRequests                      int64   "json:\"today_requests\""
	TodayTokens                        int64   "json:\"today_tokens\""
	TodayActualCost                    float64 "json:\"today_actual_cost\""
	TodayActualCostIncludingZeroOutput float64 "json:\"today_actual_cost_including_zero_output\""
}

type PlatformUsage struct {
	Platform                           string  "json:\"platform\""
	TodayActualCost                    float64 "json:\"today_actual_cost\""
	TotalActualCost                    float64 "json:\"total_actual_cost\""
	TodayActualCostIncludingZeroOutput float64 "json:\"today_actual_cost_including_zero_output\""
	TotalActualCostIncludingZeroOutput float64 "json:\"total_actual_cost_including_zero_output\""
}

type TrendDataPoint struct {
	Date                          string  "json:\"date\""
	Requests                      int64   "json:\"requests\""
	InputTokens                   int64   "json:\"input_tokens\""
	OutputTokens                  int64   "json:\"output_tokens\""
	CacheCreationTokens           int64   "json:\"cache_creation_tokens\""
	CacheReadTokens               int64   "json:\"cache_read_tokens\""
	TotalTokens                   int64   "json:\"total_tokens\""
	Cost                          float64 "json:\"cost\""
	ActualCost                    float64 "json:\"actual_cost\""
	CostIncludingZeroOutput       float64 "json:\"cost_including_zero_output\""
	ActualCostIncludingZeroOutput float64 "json:\"actual_cost_including_zero_output\""
}

type UsageLogFilters struct {
	UserID                int64
	APIKeyID              int64
	AccountID             int64
	GroupID               int64
	AccountScope          AccountScope "json:\"account_scope\""
	RequestID             string
	TraceID               string
	Model                 string
	ModelFilterSource     string
	RequestType           *int16
	Stream                *bool
	NativeCompactionV2    *bool
	BillingType           *int8
	BillingMode           string
	UpstreamModelMismatch *bool
	StartTime             *time.Time
	EndTime               *time.Time
	ExactTotal            bool
}

type UsageStats struct {
	TotalRequests                       int64          "json:\"total_requests\""
	TotalInputTokens                    int64          "json:\"total_input_tokens\""
	TotalOutputTokens                   int64          "json:\"total_output_tokens\""
	TotalCacheTokens                    int64          "json:\"total_cache_tokens\""
	TotalCacheCreationTokens            int64          "json:\"total_cache_creation_tokens\""
	TotalCacheReadTokens                int64          "json:\"total_cache_read_tokens\""
	TotalTokens                         int64          "json:\"total_tokens\""
	TotalCost                           float64        "json:\"total_cost\""
	TotalActualCost                     float64        "json:\"total_actual_cost\""
	TotalAccountCost                    *float64       "json:\"total_account_cost,omitempty\""
	TotalCostIncludingZeroOutput        float64        "json:\"total_cost_including_zero_output\""
	TotalActualCostIncludingZeroOutput  float64        "json:\"total_actual_cost_including_zero_output\""
	TotalAccountCostIncludingZeroOutput *float64       "json:\"total_account_cost_including_zero_output,omitempty\""
	AverageDurationMs                   float64        "json:\"average_duration_ms\""
	Endpoints                           []EndpointStat "json:\"endpoints,omitempty\""
	UpstreamEndpoints                   []EndpointStat "json:\"upstream_endpoints,omitempty\""
	EndpointPaths                       []EndpointStat "json:\"endpoint_paths,omitempty\""
}

type UserBreakdownDimension struct {
	GroupID               int64
	Model                 string
	FilterModel           string
	ModelType             string
	Endpoint              string
	EndpointType          string
	UserID                int64
	APIKeyID              int64
	AccountID             int64
	AccountScope          AccountScope
	RequestType           *int16
	Stream                *bool
	NativeCompactionV2    *bool
	BillingType           *int8
	BillingMode           string
	UpstreamModelMismatch *bool
	SortBy                string
}

type UserBreakdownItem struct {
	UserID                         int64   "json:\"user_id\""
	Email                          string  "json:\"email\""
	Requests                       int64   "json:\"requests\""
	InputTokens                    int64   "json:\"input_tokens\""
	OutputTokens                   int64   "json:\"output_tokens\""
	CacheTokens                    int64   "json:\"cache_tokens\""
	TotalTokens                    int64   "json:\"total_tokens\""
	Cost                           float64 "json:\"cost\""
	ActualCost                     float64 "json:\"actual_cost\""
	AccountCost                    float64 "json:\"account_cost\""
	CostIncludingZeroOutput        float64 "json:\"cost_including_zero_output\""
	ActualCostIncludingZeroOutput  float64 "json:\"actual_cost_including_zero_output\""
	AccountCostIncludingZeroOutput float64 "json:\"account_cost_including_zero_output\""
}

type UserDashboardStats struct {
	TotalAPIKeys                       int64                    "json:\"total_api_keys\""
	ActiveAPIKeys                      int64                    "json:\"active_api_keys\""
	TotalRequests                      int64                    "json:\"total_requests\""
	TotalInputTokens                   int64                    "json:\"total_input_tokens\""
	TotalOutputTokens                  int64                    "json:\"total_output_tokens\""
	TotalCacheCreationTokens           int64                    "json:\"total_cache_creation_tokens\""
	TotalCacheReadTokens               int64                    "json:\"total_cache_read_tokens\""
	TotalTokens                        int64                    "json:\"total_tokens\""
	TotalCost                          float64                  "json:\"total_cost\""
	TotalActualCost                    float64                  "json:\"total_actual_cost\""
	TotalCostIncludingZeroOutput       float64                  "json:\"total_cost_including_zero_output\""
	TotalActualCostIncludingZeroOutput float64                  "json:\"total_actual_cost_including_zero_output\""
	TodayRequests                      int64                    "json:\"today_requests\""
	TodayInputTokens                   int64                    "json:\"today_input_tokens\""
	TodayOutputTokens                  int64                    "json:\"today_output_tokens\""
	TodayCacheCreationTokens           int64                    "json:\"today_cache_creation_tokens\""
	TodayCacheReadTokens               int64                    "json:\"today_cache_read_tokens\""
	TodayTokens                        int64                    "json:\"today_tokens\""
	TodayCost                          float64                  "json:\"today_cost\""
	TodayActualCost                    float64                  "json:\"today_actual_cost\""
	TodayCostIncludingZeroOutput       float64                  "json:\"today_cost_including_zero_output\""
	TodayActualCostIncludingZeroOutput float64                  "json:\"today_actual_cost_including_zero_output\""
	AverageDurationMs                  float64                  "json:\"average_duration_ms\""
	Rpm                                int64                    "json:\"rpm\""
	Tpm                                int64                    "json:\"tpm\""
	ByPlatform                         []PlatformDashboardStats "json:\"by_platform,omitempty\""
}

type UserSpendingRankingItem struct {
	UserID                        int64   "json:\"user_id\""
	Email                         string  "json:\"email\""
	Username                      string  "json:\"username\""
	ActualCost                    float64 "json:\"actual_cost\""
	ActualCostIncludingZeroOutput float64 "json:\"actual_cost_including_zero_output\""
	Requests                      int64   "json:\"requests\""
	Tokens                        int64   "json:\"tokens\""
}

type UserSpendingRankingResponse struct {
	Ranking                            []UserSpendingRankingItem "json:\"ranking\""
	TotalActualCost                    float64                   "json:\"total_actual_cost\""
	TotalActualCostIncludingZeroOutput float64                   "json:\"total_actual_cost_including_zero_output\""
	TotalRequests                      int64                     "json:\"total_requests\""
	TotalTokens                        int64                     "json:\"total_tokens\""
}

type UserUsageTrendPoint struct {
	Date                          string  "json:\"date\""
	UserID                        int64   "json:\"user_id\""
	Email                         string  "json:\"email\""
	Username                      string  "json:\"username\""
	Requests                      int64   "json:\"requests\""
	Tokens                        int64   "json:\"tokens\""
	Cost                          float64 "json:\"cost\""
	ActualCost                    float64 "json:\"actual_cost\""
	CostIncludingZeroOutput       float64 "json:\"cost_including_zero_output\""
	ActualCostIncludingZeroOutput float64 "json:\"actual_cost_including_zero_output\""
}
