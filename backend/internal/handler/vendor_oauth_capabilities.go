package handler

import (
	"net/http"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/gin-gonic/gin"
)

func (h *VendorPortalHandler) GetVendorGeminiOAuthCapabilities(c *gin.Context) {
	if _, ok := h.requireActiveVendor(c); !ok {
		return
	}
	if h.geminiOAuth == nil {
		response.Error(c, http.StatusServiceUnavailable, "Vendor Gemini OAuth is unavailable")
		return
	}
	response.Success(c, h.geminiOAuth.GetOAuthConfig())
}

func (h *VendorPortalHandler) GetVendorGrokOAuthCapabilities(c *gin.Context) {
	if _, ok := h.requireActiveVendor(c); !ok {
		return
	}
	if h.grokOAuth == nil {
		response.Error(c, http.StatusServiceUnavailable, "Vendor Grok OAuth is unavailable")
		return
	}
	response.Success(c, h.grokOAuth.GetCapabilities())
}
