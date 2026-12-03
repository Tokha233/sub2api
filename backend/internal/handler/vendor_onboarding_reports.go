package handler

import (
	"strconv"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func (h *VendorPortalHandler) onboardingVendor(c *gin.Context) (*model.Vendor, bool) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return nil, false
	}
	if h.onboarding == nil {
		response.Error(c, 503, "Onboarding service is unavailable")
		return nil, false
	}
	return v, true
}
func (h *VendorPortalHandler) ListVendorOnboardingRules(c *gin.Context) {
	v, ok := h.onboardingVendor(c)
	if !ok {
		return
	}
	rules, err := h.onboarding.ListRules(c.Request.Context(), &v.ID)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, rules)
}
func (h *VendorPortalHandler) GetVendorOnboardingQueueStats(c *gin.Context) {
	v, ok := h.onboardingVendor(c)
	if !ok {
		return
	}
	stats, err := h.onboarding.QueueStats(c.Request.Context(), &v.ID)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, stats)
}
func (h *VendorPortalHandler) ListVendorOnboardingLogs(c *gin.Context) {
	v, ok := h.onboardingVendor(c)
	if !ok {
		return
	}
	var q vendorOnboardingLogsQuery
	if err := c.ShouldBindQuery(&q); err != nil {
		response.BadRequest(c, "Invalid query parameters: "+err.Error())
		return
	}
	rows, total, err := h.onboarding.ListLogs(c.Request.Context(), &v.ID, q)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"items": rows, "logs": rows, "total": total})
}
func (h *VendorPortalHandler) GetVendorOnboardingWorker(c *gin.Context) {
	if _, ok := h.onboardingVendor(c); !ok {
		return
	}
	response.Success(c, gin.H{"enabled": h.onboarding.WorkerEnabled(c.Request.Context()), "read_only": true})
}

func (h *VendorPortalHandler) ListVendorOnboardingQueue(c *gin.Context) {
	v, ok := h.onboardingVendor(c)
	if !ok {
		return
	}
	var q service.QueueItemFilter
	if err := c.ShouldBindQuery(&q); err != nil {
		response.BadRequest(c, "Invalid query parameters: "+err.Error())
		return
	}
	rows, total, err := h.onboarding.ListQueue(c.Request.Context(), &v.ID, q)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"items": rows, "total": total})
}

func (h *VendorPortalHandler) DeleteVendorOnboardingItems(c *gin.Context) {
	v, ok := h.onboardingVendor(c)
	if !ok {
		return
	}
	var req vendorOnboardingIDsRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	if err := h.onboarding.DeleteQueueItems(c.Request.Context(), &v.ID, req.IDs); err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"message": "Items deleted"})
}
func (h *VendorPortalHandler) DeleteVendorOnboardingRule(c *gin.Context) {
	v, ok := h.onboardingVendor(c)
	if !ok {
		return
	}
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid rule ID")
		return
	}
	if err := h.onboarding.DeleteRule(c.Request.Context(), &v.ID, id); err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"message": "Rule deleted"})
}
