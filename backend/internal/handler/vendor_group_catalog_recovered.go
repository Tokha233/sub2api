package handler

import (
	"errors"
	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
	"strconv"
	"strings"
)

func vendorGroupError(c *gin.Context, err error) {
	switch {
	case errors.Is(err, service.ErrVendorGroupDisabled), errors.Is(err, service.ErrVendorGroupPlatform):
		response.Forbidden(c, err.Error())
	case errors.Is(err, service.ErrVendorGroupCapacity):
		response.BadRequest(c, err.Error())
	case errors.Is(err, service.ErrVendorGroupInvisible):
		response.NotFound(c, err.Error())
	default:
		response.ErrorFrom(c, err)
	}
}
func (h *VendorPortalHandler) managedGroupAccess(c *gin.Context) (*model.Vendor, service.VendorGroupCatalog, bool) {
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return nil, nil, false
	}
	repo, ok := h.repo.(service.VendorGroupCatalog)
	if !ok || h.adminGroups == nil {
		response.Error(c, 503, "Vendor group management is unavailable")
		return nil, nil, false
	}
	return vendor, repo, true
}
func (h *VendorPortalHandler) ListManagedGroups(c *gin.Context) {
	vendor, repo, ok := h.managedGroupAccess(c)
	if !ok {
		return
	}
	rows, err := repo.ListManagedVendorGroups(c.Request.Context(), vendor.ID)
	if err != nil {
		vendorGroupError(c, err)
		return
	}
	response.Success(c, rows)
}
func loadManagedGroupRequest(c *gin.Context) (vendorGroupRequest, bool) {
	var input vendorGroupRequest
	if err := c.ShouldBindJSON(&input); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return input, false
	}
	return input, true
}
func checkManagedGroupID(c *gin.Context, repo service.VendorGroupCatalog, vendorID int64) (int64, bool) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id <= 0 {
		response.BadRequest(c, "Invalid group ID")
		return 0, false
	}
	if err = repo.CheckManagedVendorGroup(c.Request.Context(), vendorID, id); err != nil {
		vendorGroupError(c, err)
		return 0, false
	}
	return id, true
}
func writeManagedVendorGroup(c *gin.Context, repo service.VendorGroupCatalog, vendorID, groupID int64, created bool) {
	rows, err := repo.ListManagedVendorGroups(c.Request.Context(), vendorID)
	if err != nil {
		vendorGroupError(c, err)
		return
	}
	for _, v := range rows {
		if v.ID == groupID && v.Owned {
			if created {
				response.Created(c, v)
			} else {
				response.Success(c, v)
			}
			return
		}
	}
	response.NotFound(c, "Resource not found")
}
func (h *VendorPortalHandler) CreateManagedGroup(c *gin.Context) {
	vendor, repo, ok := h.managedGroupAccess(c)
	if !ok {
		return
	}
	in, ok := loadManagedGroupRequest(c)
	if !ok {
		return
	}
	platform := strings.ToLower(strings.TrimSpace(in.Platform))
	if err := repo.CheckManagedVendorGroupPlatform(c.Request.Context(), vendor.ID, platform); err != nil {
		vendorGroupError(c, err)
		return
	}
	g, err := h.adminGroups.CreateGroup(service.WithVendorGroupMutation(c.Request.Context(), vendor.ID), &service.CreateGroupInput{Name: strings.TrimSpace(in.Name), Description: strings.TrimSpace(in.Description), Platform: platform, RateMultiplier: 1, IsExclusive: true, VendorAssignable: true, SubscriptionType: service.SubscriptionTypeStandard, RPMLimit: in.RPMLimit})
	if err != nil {
		vendorGroupError(c, err)
		return
	}
	writeManagedVendorGroup(c, repo, vendor.ID, g.ID, true)
}
func (h *VendorPortalHandler) UpdateManagedGroup(c *gin.Context) {
	vendor, repo, ok := h.managedGroupAccess(c)
	if !ok {
		return
	}
	id, ok := checkManagedGroupID(c, repo, vendor.ID)
	if !ok {
		return
	}
	in, ok := loadManagedGroupRequest(c)
	if !ok {
		return
	}
	desc := strings.TrimSpace(in.Description)
	_, err := h.adminGroups.UpdateGroup(service.WithVendorGroupMutation(c.Request.Context(), vendor.ID), id, &service.UpdateGroupInput{Name: strings.TrimSpace(in.Name), Description: &desc, Status: in.Status, RPMLimit: &in.RPMLimit})
	if err != nil {
		vendorGroupError(c, err)
		return
	}
	writeManagedVendorGroup(c, repo, vendor.ID, id, false)
}
func (h *VendorPortalHandler) DeleteManagedGroup(c *gin.Context) {
	vendor, repo, ok := h.managedGroupAccess(c)
	if !ok {
		return
	}
	id, ok := checkManagedGroupID(c, repo, vendor.ID)
	if !ok {
		return
	}
	if err := h.adminGroups.DeleteGroupIfEmpty(service.WithVendorGroupMutation(c.Request.Context(), vendor.ID), id); err != nil {
		vendorGroupError(c, err)
		return
	}
	response.Success(c, gin.H{"message": "Group deleted"})
}
