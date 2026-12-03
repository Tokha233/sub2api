package handler

import (
	"context"
	"errors"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/server/middleware"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
	"net/http"
)

func (h *VendorPortalHandler) consumerUser(ctx context.Context, b *service.VendorConsumerBinding) (*service.User, error) {
	if b == nil {
		return nil, nil
	}
	if h.consumerUsers == nil {
		return nil, service.ErrVendorConsumerBindingUnavailable
	}
	u, err := h.consumerUsers.GetByID(ctx, b.UserID)
	if errors.Is(err, service.ErrUserNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	if u == nil || u.ID != b.UserID || u.Role != service.RoleUser || !u.IsActive() || u.TokenVersion != b.UserTokenVersion {
		return nil, nil
	}
	return u, nil
}
func (h *VendorPortalHandler) vendorConsumer(c *gin.Context) (*service.VendorConsumerBinding, *service.User, bool) {
	vendor, ok := h.requireActiveVendor(c)
	if !ok {
		return nil, nil, false
	}
	ctx := c.Request.Context()
	b, err := h.vendorService.GetConsumerBinding(ctx, vendor.ID)
	if err != nil {
		response.ErrorFrom(c, err)
		return nil, nil, false
	}
	u, err := h.consumerUser(ctx, b)
	if err != nil {
		response.ErrorFrom(c, err)
		return nil, nil, false
	}
	return b, u, true
}
func (h *VendorPortalHandler) GetConsumerProfile(c *gin.Context) {
	b, u, ok := h.vendorConsumer(c)
	if !ok {
		return
	}
	profile := vendorConsumerProfile{}
	if b != nil {
		profile.Linked = true
		profile.UserID = b.UserID
		profile.ReauthorizationRequired = u == nil
	}
	if u != nil {
		profile.User = &vendorConsumerUser{ID: u.ID, Email: u.Email, Username: u.Username, Balance: u.Balance, Status: u.Status}
	}
	response.Success(c, profile)
}

// RequireBoundConsumer authenticates only the read-only consumer group catalogue routes.
func (h *VendorPortalHandler) RequireBoundConsumer(c *gin.Context) {
	b, u, ok := h.vendorConsumer(c)
	if !ok {
		c.Abort()
		return
	}
	if b == nil {
		c.AbortWithStatusJSON(http.StatusForbidden, gin.H{"code": "VENDOR_CONSUMER_NOT_LINKED", "message": "请先绑定自己的调用账户"})
		return
	}
	if u == nil {
		c.AbortWithStatusJSON(http.StatusForbidden, gin.H{"code": "VENDOR_CONSUMER_REAUTH_REQUIRED", "message": "调用账户授权已失效，请重新验证或解除绑定"})
		return
	}
	c.Set(string(middleware.ContextKeyUser), middleware.AuthSubject{UserID: u.ID, Concurrency: u.Concurrency})
	c.Set(string(middleware.ContextKeyUserRole), service.RoleUser)
	c.Next()
}
