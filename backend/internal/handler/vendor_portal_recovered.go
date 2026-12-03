package handler

import (
	"database/sql"
	"errors"
	"net/http"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/config"
	"github.com/Wei-Shaw/sub2api/internal/handler/admin"
	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/pkg/timezone"
	"github.com/Wei-Shaw/sub2api/internal/server/middleware"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

type VendorPortalHandler struct {
	openAIQuota     *service.OpenAIQuotaService
	grokQuota       *service.GrokQuotaService
	geminiOAuth     *service.GeminiOAuthService
	grokOAuth       *service.GrokOAuthService
	policyTemplates *service.PolicyTemplateService
	onboarding      service.OnboardingRepository
	scheduledTests  *service.ScheduledTestService
	accountStats    vendorAccountUsageReader
	cnQuota         *service.CNProviderQuotaService
	cnBalance       *service.CNProviderBalanceService
	accountModels   vendorAccountModelsHandler
	accountUsage    vendorAccountUsageDetailsReader
	openCodeUsage   *service.OpenCodeGoUsageService
	ollamaUsage     *service.OllamaCloudUsageService
	settings        *service.SettingService
	consumerUsers   vendorConsumerUserReader
	channels        service.ChannelRepository
	adminGroups     service.AdminService
	modelMappings   *service.ClaudeOpenAIModelMappingService
	concurrency     vendorAccountConcurrencyReader
	sessions        service.SessionLimitCache
	rpmCache        service.RPMCache
	vendorService   *service.VendorService
	opsService      *service.OpsService
	tlsProfiles     *service.TLSFingerprintProfileService
	repo            service.VendorRepository
	jwtSecret       string
	jwtExpireHour   int
}

func NewVendorPortalHandler(templates *service.PolicyTemplateService, onboarding service.OnboardingRepository, users *service.UserService, channels service.ChannelRepository, adminGroups service.AdminService, modelMappings *service.ClaudeOpenAIModelMappingService, vendors *service.VendorService, repo service.VendorRepository, ops *service.OpsService, concurrency *service.ConcurrencyService, rpmCache service.RPMCache, sessions service.SessionLimitCache, settings *service.SettingService, openCode *service.OpenCodeGoUsageService, ollama *service.OllamaCloudUsageService, models *admin.AccountHandler, usage *service.AccountUsageService, cnQuota *service.CNProviderQuotaService, cnBalance *service.CNProviderBalanceService, scheduledTests *service.ScheduledTestService, geminiOAuth *service.GeminiOAuthService, grokOAuth *service.GrokOAuthService, openAIQuota *service.OpenAIQuotaService, grokQuota *service.GrokQuotaService, tlsProfiles *service.TLSFingerprintProfileService, cfg *config.Config) *VendorPortalHandler {
	return &VendorPortalHandler{openAIQuota: openAIQuota, grokQuota: grokQuota, geminiOAuth: geminiOAuth, grokOAuth: grokOAuth, policyTemplates: templates, onboarding: onboarding, scheduledTests: scheduledTests, accountStats: usage, cnQuota: cnQuota, cnBalance: cnBalance, accountModels: models, accountUsage: usage, openCodeUsage: openCode, ollamaUsage: ollama, settings: settings, consumerUsers: users, channels: channels, adminGroups: adminGroups, modelMappings: modelMappings, vendorService: vendors, opsService: ops, tlsProfiles: tlsProfiles, concurrency: concurrency, rpmCache: rpmCache, sessions: sessions, repo: repo, jwtSecret: cfg.JWT.Secret, jwtExpireHour: cfg.JWT.ExpireHour}
}

// GetTLSProfiles 获取 TLS 指纹模板列表（供应商只读）
// GET /api/v1/vendor/tls-profiles
func (h *VendorPortalHandler) GetTLSProfiles(c *gin.Context) {
	profiles, err := h.tlsProfiles.List(c.Request.Context())
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"profiles": profiles})
}

type vendorLoginRequest struct {
	Email    string `json:"email" binding:"required"`
	Password string `json:"password" binding:"required"`
}

func publicVendorProfile(v *model.Vendor) gin.H {
	return gin.H{"id": v.ID, "username": v.Username, "email": v.Email, "status": v.Status}
}
func (h *VendorPortalHandler) Login(c *gin.Context) {
	var in vendorLoginRequest
	if err := c.ShouldBindJSON(&in); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	v, err := h.vendorService.AuthenticateVendor(c.Request.Context(), in.Email, in.Password)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"code": "INVALID_CREDENTIALS", "message": "invalid email or password"})
		return
	}
	token, err := middleware.GenerateVendorToken(v.ID, h.jwtSecret, h.jwtExpireHour)
	if err != nil {
		response.InternalError(c, "Failed to generate token")
		return
	}
	hours := h.jwtExpireHour
	if hours <= 0 {
		hours = 24
	}
	response.Success(c, gin.H{"access_token": token, "token_type": "Bearer", "expires_in": hours * 3600, "vendor": publicVendorProfile(v)})
}
func (h *VendorPortalHandler) requireActiveVendor(c *gin.Context) (*model.Vendor, bool) {
	id, ok := middleware.GetVendorIDFromContext(c)
	if !ok {
		response.Unauthorized(c, "Vendor not found")
		return nil, false
	}
	v, err := h.repo.GetByID(c.Request.Context(), id)
	if err != nil && !errors.Is(err, sql.ErrNoRows) {
		response.InternalError(c, "Failed to load vendor")
		return nil, false
	}
	if v == nil || strings.EqualFold(strings.TrimSpace(v.Status), "deleted") {
		response.Unauthorized(c, "Vendor not found")
		return nil, false
	}
	switch strings.ToLower(strings.TrimSpace(v.Status)) {
	case "suspended":
		response.Forbidden(c, "Vendor account is suspended")
	case "active":
		return v, true
	default:
		response.Forbidden(c, "Vendor account is not active")
	}
	return nil, false
}
func (h *VendorPortalHandler) GetProfile(c *gin.Context) {
	if v, ok := h.requireActiveVendor(c); ok {
		response.Success(c, publicVendorProfile(v))
	}
}
func (h *VendorPortalHandler) GetUsage(c *gin.Context) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return
	}
	period := c.DefaultQuery("period", "7d")
	end := timezone.Now()
	start := end
	switch period {
	case "30d":
		start = end.AddDate(0, 0, -30)
	case "today":
		start = timezone.StartOfDay(end)
	default:
		period = "7d"
		start = end.AddDate(0, 0, -7)
	}
	usage, err := h.vendorService.GetVendorUsage(c.Request.Context(), v.ID, start, end)
	if err != nil {
		response.InternalError(c, "Failed to fetch usage")
		return
	}
	response.Success(c, gin.H{"period": period, "total_cost": usage.TotalCost, "total_cost_including_zero_output": usage.TotalCostIncludingZeroOutput, "account_count": usage.AccountCount})
}

func (h *VendorPortalHandler) GetModelMappings(c *gin.Context) {
	if _, ok := h.requireActiveVendor(c); !ok {
		return
	}
	if h.modelMappings == nil {
		response.Success(c, []any{})
		return
	}
	rows, err := h.modelMappings.ListMappings(c.Request.Context())
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, rows)
}
