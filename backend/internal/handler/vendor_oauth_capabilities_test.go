package handler

import (
	"context"
	"database/sql"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
)

type capabilityVendorFixture struct {
	service.VendorRepository
	row *model.Vendor
	err error
}

func (r capabilityVendorFixture) GetByID(context.Context, int64) (*model.Vendor, error) {
	return r.row, r.err
}

// The deployed handlers distinguish an unavailable capability service from lookup
// failures. The live configuration matrix exercises the healthy implementations.
func TestVendorProviderCapabilityErrors(t *testing.T) {
	for _, tc := range []struct {
		name    string
		repo    capabilityVendorFixture
		code    int
		message string
	}{
		{"missing vendor", capabilityVendorFixture{err: sql.ErrNoRows}, http.StatusUnauthorized, "Vendor not found"},
		{"suspended vendor", capabilityVendorFixture{row: &model.Vendor{Status: "suspended"}}, http.StatusForbidden, "Vendor account is suspended"},
		{"vendor lookup failure", capabilityVendorFixture{err: errors.New("fixture")}, http.StatusInternalServerError, "Failed to load vendor"},
		{"active vendor", capabilityVendorFixture{row: &model.Vendor{Status: "active"}}, http.StatusServiceUnavailable, ""},
	} {
		h := VendorPortalHandler{repo: tc.repo}
		for _, provider := range []struct {
			name     string
			endpoint gin.HandlerFunc
		}{{"Gemini", h.GetVendorGeminiOAuthCapabilities}, {"Grok", h.GetVendorGrokOAuthCapabilities}} {
			t.Run(tc.name+"/"+provider.name, func(t *testing.T) {
				w := httptest.NewRecorder()
				c, _ := gin.CreateTestContext(w)
				c.Request = httptest.NewRequest(http.MethodGet, "/", nil)
				c.Set("vendor_id", int64(1))
				provider.endpoint(c)
				require.Equal(t, tc.code, w.Code)
				message := tc.message
				if tc.code == http.StatusServiceUnavailable {
					message = "Vendor " + provider.name + " OAuth is unavailable"
				}
				require.Contains(t, w.Body.String(), message)
			})
		}
	}
}
