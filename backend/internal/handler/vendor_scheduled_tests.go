package handler

import (
	"context"
	"net/http"
	"strconv"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func (h *VendorPortalHandler) scheduledTestOwner(c *gin.Context) (int64, bool) {
	vendor, policy, ok := h.vendorAccountReadPolicy(c)
	if !ok {
		return 0, false
	}
	if policy == nil || !policy.CanScheduleAccountTests {
		response.Forbidden(c, "This operation is not enabled for the vendor")
		return 0, false
	}
	return vendor.ID, true
}

func (h *VendorPortalHandler) scheduledPlanForVendor(c *gin.Context) (context.Context, *service.ScheduledTestPlan, bool) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id <= 0 {
		response.BadRequest(c, "invalid plan id")
		return nil, nil, false
	}
	vendorID, ok := h.scheduledTestOwner(c)
	if !ok {
		return nil, nil, false
	}
	ctx := service.WithAccountMutationVendorID(c.Request.Context(), vendorID)
	plan, err := h.scheduledTests.GetPlan(ctx, id)
	if err != nil {
		response.NotFound(c, "plan not found")
		return nil, nil, false
	}
	_, ctx, ok = h.vendorBoundAccount(c, vendorID, plan.AccountID)
	return ctx, plan, ok
}

func (h *VendorPortalHandler) ListVendorScheduledTestPlans(c *gin.Context) {
	accountID, ok := vendorAccountPathID(c)
	if !ok {
		return
	}
	vendorID, ok := h.scheduledTestOwner(c)
	if !ok {
		return
	}
	_, ctx, ok := h.vendorBoundAccount(c, vendorID, accountID)
	if !ok {
		return
	}
	plans, err := h.scheduledTests.ListPlansByAccount(ctx, accountID)
	if err != nil {
		response.InternalError(c, err.Error())
		return
	}
	if plans == nil {
		plans = []*service.ScheduledTestPlan{}
	}
	c.JSON(http.StatusOK, plans)
}

func (h *VendorPortalHandler) ListVendorScheduledTestResults(c *gin.Context) {
	ctx, plan, ok := h.scheduledPlanForVendor(c)
	if !ok {
		return
	}
	limit, err := strconv.Atoi(strings.TrimSpace(c.Query("limit")))
	if err != nil {
		limit = 50
	}
	results, err := h.scheduledTests.ListResults(ctx, plan.ID, limit)
	if err != nil {
		response.InternalError(c, err.Error())
		return
	}
	if results == nil {
		results = []*service.ScheduledTestResult{}
	}
	c.JSON(http.StatusOK, results)
}

func (h *VendorPortalHandler) recordScheduledPlan(ctx context.Context, action string, plan *service.ScheduledTestPlan) {
	vendorID, ok := service.AccountMutationVendorIDFromContext(ctx)
	if !ok {
		return
	}
	metadata := map[string]any{"account_id": plan.AccountID}
	if action != "delete" {
		metadata["enabled"] = plan.Enabled
	}
	if writer, ok := h.repo.(interface {
		RecordVendorAudit(context.Context, int64, string, string, int64, map[string]any) error
	}); ok {
		_ = writer.RecordVendorAudit(ctx, vendorID, "scheduled_test_plan."+action, "scheduled_test_plan", plan.ID, metadata)
	}
}

func (h *VendorPortalHandler) CreateVendorScheduledTestPlan(c *gin.Context) {
	var req vendorCreateScheduledTestPlanRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	if req.AccountID <= 0 {
		response.BadRequest(c, "invalid account id")
		return
	}
	vendorID, ok := h.scheduledTestOwner(c)
	if !ok {
		return
	}
	_, ctx, ok := h.vendorBoundAccount(c, vendorID, req.AccountID)
	if !ok {
		return
	}
	plan := &service.ScheduledTestPlan{AccountID: req.AccountID, ModelID: req.ModelID, CronExpression: strings.TrimSpace(req.CronExpression), Enabled: req.Enabled == nil || *req.Enabled, MaxResults: req.MaxResults, AutoRecover: req.AutoRecover != nil && *req.AutoRecover}
	created, err := h.scheduledTests.CreatePlan(ctx, plan)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	h.recordScheduledPlan(ctx, "create", created)
	c.JSON(http.StatusOK, created)
}

func (h *VendorPortalHandler) UpdateVendorScheduledTestPlan(c *gin.Context) {
	ctx, plan, ok := h.scheduledPlanForVendor(c)
	if !ok {
		return
	}
	var req vendorUpdateScheduledTestPlanRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	if req.ModelID != "" {
		plan.ModelID = req.ModelID
	}
	if req.CronExpression != "" {
		plan.CronExpression = strings.TrimSpace(req.CronExpression)
	}
	if req.Enabled != nil {
		plan.Enabled = *req.Enabled
	}
	if req.AutoRecover != nil {
		plan.AutoRecover = *req.AutoRecover
	}
	if req.MaxResults > 0 {
		plan.MaxResults = req.MaxResults
	}
	updated, err := h.scheduledTests.UpdatePlan(ctx, plan)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	h.recordScheduledPlan(ctx, "update", updated)
	c.JSON(http.StatusOK, updated)
}

func (h *VendorPortalHandler) DeleteVendorScheduledTestPlan(c *gin.Context) {
	ctx, plan, ok := h.scheduledPlanForVendor(c)
	if !ok {
		return
	}
	if err := h.scheduledTests.DeletePlan(ctx, plan.ID); err != nil {
		response.InternalError(c, err.Error())
		return
	}
	h.recordScheduledPlan(ctx, "delete", plan)
	c.JSON(http.StatusOK, gin.H{"message": "deleted"})
}
