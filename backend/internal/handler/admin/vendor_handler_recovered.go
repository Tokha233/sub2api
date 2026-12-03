package admin

import (
	"errors"
	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
	"net/http"
	"strconv"
	"time"
)

type VendorHandler struct {
	vendors *service.VendorService
}

func NewVendorHandler(vendors *service.VendorService) *VendorHandler {
	return &VendorHandler{vendors: vendors}
}

func (h *VendorHandler) List(c *gin.Context) {
	vendors, err := h.vendors.ListVendors(c.Request.Context())
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	if vendors == nil {
		vendors = []*model.VendorWithStats{}
	}
	response.Success(c, vendors)
}

func writeVendorMutationError(c *gin.Context, err error) {
	if errors.Is(err, service.ErrVendorEmailExists) || errors.Is(err, service.ErrVendorEmailAmbiguous) {
		response.Error(c, http.StatusConflict, err.Error())
		return
	}
	response.BadRequest(c, err.Error())
}

func (h *VendorHandler) Create(c *gin.Context) {
	var req service.CreateVendorRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	vendor, err := h.vendors.CreateVendor(c.Request.Context(), &req)
	if err != nil {
		writeVendorMutationError(c, err)
		return
	}
	response.Success(c, vendor)
}

func (h *VendorHandler) Update(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "invalid id")
		return
	}
	var req service.UpdateVendorRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	vendor, err := h.vendors.UpdateVendor(c.Request.Context(), id, &req)
	if err != nil {
		writeVendorMutationError(c, err)
		return
	}
	response.Success(c, vendor)
}

func (h *VendorHandler) Delete(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "invalid id")
		return
	}
	if err := h.vendors.DeleteVendor(c.Request.Context(), id); err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"message": "deleted"})
}

func (h *VendorHandler) Usage(c *gin.Context) {
	var ownerID int64
	if owner := c.Query("owner_user_id"); owner != "" {
		var err error
		ownerID, err = strconv.ParseInt(owner, 10, 64)
		if err != nil || ownerID < 0 {
			response.BadRequest(c, "invalid owner_user_id")
			return
		}
	}
	days, err := strconv.Atoi(c.DefaultQuery("days", "7"))
	if err != nil || days < 1 || days > 366 {
		response.BadRequest(c, "days must be between 1 and 366")
		return
	}
	end := time.Now()
	result, err := h.vendors.GetVendorUsageDetails(c.Request.Context(), ownerID, end.AddDate(0, 0, -days), end)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, result)
}

func (h *VendorHandler) GetProxies(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "invalid id")
		return
	}
	ids, err := h.vendors.GetVendorProxyIDs(c.Request.Context(), id)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"proxy_ids": ids})
}

type assignProxiesRequest struct {
	ProxyIDs []int64 `json:"proxy_ids"`
}

func (h *VendorHandler) AssignProxies(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "invalid id")
		return
	}
	var req assignProxiesRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	if err := h.vendors.AssignProxies(c.Request.Context(), id, req.ProxyIDs); err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"message": "proxies assigned"})
}
