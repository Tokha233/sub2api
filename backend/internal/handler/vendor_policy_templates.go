package handler

import (
	"strconv"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func vendorManagedPolicyTemplateFromModel(t *model.PolicyTemplate, owned bool) vendorManagedPolicyTemplate {
	return vendorManagedPolicyTemplate{ID: t.ID, Name: t.Name, Description: t.Description, GroupIDs: t.GroupIDs,
		Policy: t.Policy, AccountOptions: t.AccountOptions, Type: t.Type, IsDefault: t.IsDefault,
		CreatedAt: t.CreatedAt.UTC().Format(time.RFC3339), UpdatedAt: t.UpdatedAt.UTC().Format(time.RFC3339), Owned: owned, ReadOnly: !owned}
}

func (h *VendorPortalHandler) vendorTemplateAccess(c *gin.Context) (*model.Vendor, bool) {
	v, ok := h.requireActiveVendor(c)
	if !ok {
		return nil, false
	}
	if h.policyTemplates == nil {
		response.Error(c, 503, "Vendor policy template management is unavailable")
		return nil, false
	}
	return v, true
}

func (h *VendorPortalHandler) ListManagedPolicyTemplates(c *gin.Context) {
	v, ok := h.vendorTemplateAccess(c)
	if !ok {
		return
	}
	rows, err := h.policyTemplates.VendorTemplates(c.Request.Context(), v.ID)
	if err != nil {
		vendorGroupError(c, err)
		return
	}
	list := make([]vendorManagedPolicyTemplate, 0, len(rows))
	for _, row := range rows {
		list = append(list, vendorManagedPolicyTemplateFromModel(row.Template, row.Owned))
	}
	response.Success(c, list)
}

func (h *VendorPortalHandler) CreateManagedPolicyTemplate(c *gin.Context) {
	v, ok := h.vendorTemplateAccess(c)
	if !ok {
		return
	}
	ctx := c.Request.Context()
	if err := h.policyTemplates.CheckVendorTemplateWrite(ctx, v.ID, 0); err != nil {
		vendorGroupError(c, err)
		return
	}
	var in service.CreatePolicyTemplateRequest
	if err := c.ShouldBindJSON(&in); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	t, err := h.policyTemplates.CreateVendorTemplate(ctx, v.ID, in)
	if err != nil {
		vendorGroupError(c, err)
		return
	}
	response.Created(c, vendorManagedPolicyTemplateFromModel(t, true))
}

func (h *VendorPortalHandler) vendorTemplateTarget(c *gin.Context) (int64, int64, bool) {
	v, ok := h.vendorTemplateAccess(c)
	if !ok {
		return 0, 0, false
	}
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id <= 0 {
		response.BadRequest(c, "Invalid policy template ID")
		return 0, 0, false
	}
	return v.ID, id, true
}

func (h *VendorPortalHandler) UpdateManagedPolicyTemplate(c *gin.Context) {
	owner, id, ok := h.vendorTemplateTarget(c)
	if !ok {
		return
	}
	ctx := c.Request.Context()
	if err := h.policyTemplates.CheckVendorTemplateWrite(ctx, owner, id); err != nil {
		vendorGroupError(c, err)
		return
	}
	var in service.UpdatePolicyTemplateRequest
	if err := c.ShouldBindJSON(&in); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}
	t, err := h.policyTemplates.UpdateVendorTemplate(ctx, owner, id, in)
	if err != nil {
		vendorGroupError(c, err)
		return
	}
	response.Success(c, vendorManagedPolicyTemplateFromModel(t, true))
}

func (h *VendorPortalHandler) DeleteManagedPolicyTemplate(c *gin.Context) {
	owner, id, ok := h.vendorTemplateTarget(c)
	if !ok {
		return
	}
	if err := h.policyTemplates.DeleteVendorTemplate(c.Request.Context(), owner, id); err != nil {
		vendorGroupError(c, err)
		return
	}
	response.Success(c, gin.H{"message": "Policy template deleted"})
}
