package routes

import (
	"github.com/Wei-Shaw/sub2api/internal/handler"
	"github.com/Wei-Shaw/sub2api/internal/server/middleware"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func RegisterVendorRoutes(v1 *gin.RouterGroup, h *handler.VendorPortalHandler, signingSecret string, keys *handler.APIKeyHandler, usage *handler.UsageHandler, settings *service.SettingService, limiter *middleware.PanelRateLimiter, audit middleware.AuditLogMiddleware) {
	vendor := v1.Group("/vendor")
	vendor.POST("/auth/login", h.Login)
	private := vendor.Group("", middleware.VendorAuth(signingSecret))
	private.GET("/capabilities", h.GetCapabilities)
	private.GET("/channels", h.ListVendorChannels)
	private.GET("/accounts/:id", h.GetManagedAccount)
	private.GET("/accounts/:id/models", h.GetVendorAccountModels)
	private.GET("/accounts/:id/usage", h.GetManagedAccountUsage)
	private.GET("/accounts/:id/stats", h.GetManagedAccountStats)
	private.GET("/accounts/:id/today-stats", h.GetManagedAccountTodayStats)
	private.GET("/accounts/:id/opencode-go-usage", h.GetVendorOpenCodeGoUsageState)
	private.GET("/accounts/:id/ollama-cloud-usage", h.GetVendorOllamaCloudUsageState)
	private.GET("/cn-providers/accounts/:id/quota", h.QueryVendorCNQuota)
	private.GET("/cn-providers/accounts/:id/balance", h.QueryVendorCNBalance)
	private.GET("/managed-accounts", h.ListManagedAccounts)
	private.GET("/managed-proxies", h.ListManagedProxies)
	private.GET("/proxies", h.GetProxies)
	private.GET("/settings/web-search-emulation", h.GetVendorWebSearchEmulationConfig)
	private.GET("/groups", h.ListManagedGroups)
	private.POST("/groups", h.CreateManagedGroup)
	private.PUT("/groups/:id", h.UpdateManagedGroup)
	private.DELETE("/groups/:id", h.DeleteManagedGroup)
	private.GET("/model-mappings", h.GetModelMappings)
	private.GET("/me", h.GetProfile)
	private.GET("/consumer/profile", h.GetConsumerProfile)
	consumer := private.Group("/consumer", h.RequireBoundConsumer, middleware.BackendModeUserGuard(settings), limiter.Global(), gin.HandlerFunc(audit))
	consumer.GET("/groups/available", keys.GetAvailableGroups)
	consumer.GET("/groups/rates", keys.GetUserGroupRates)
	consumer.POST("/usage/dashboard/api-keys-usage", limiter.Heavy(), usage.DashboardAPIKeysUsage)
	private.GET("/usage", h.GetUsage)
	private.GET("/metrics", h.GetMetrics)
	private.GET("/dashboard", h.GetDashboard)
	private.GET("/audit", h.ListAudit)
	private.GET("/request-logs", h.ListRequestLogs)
	private.GET("/request-logs/errors/:id", h.GetRequestLogError)
	private.GET("/alerts/logs", h.GetAlertLogs)
	private.GET("/accounts/lifecycle-summary", h.GetLifecycleSummary)
}
