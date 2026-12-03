package middleware

import (
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type VendorClaims struct {
	VendorID int64  `json:"vendor_id"`
	Role     string `json:"role"`
	jwt.RegisteredClaims
}

func GenerateVendorToken(vendorID int64, secret string, expireHour int) (string, error) {
	if expireHour <= 0 {
		expireHour = 24
	}
	claims := VendorClaims{VendorID: vendorID, Role: "vendor", RegisteredClaims: jwt.RegisteredClaims{
		ExpiresAt: jwt.NewNumericDate(time.Now().Add(time.Duration(expireHour) * time.Hour)),
		IssuedAt:  jwt.NewNumericDate(time.Now()),
	}}
	return jwt.NewWithClaims(jwt.SigningMethodHS256, claims).SignedString([]byte(secret))
}

func VendorAuth(secret string) gin.HandlerFunc {
	return func(c *gin.Context) {
		auth := c.GetHeader("Authorization")
		if auth == "" {
			AbortWithError(c, http.StatusUnauthorized, "UNAUTHORIZED", "Authorization header is required")
			return
		}
		parts := strings.SplitN(auth, " ", 2)
		if len(parts) != 2 || !strings.EqualFold(parts[0], "Bearer") {
			AbortWithError(c, http.StatusUnauthorized, "INVALID_AUTH_HEADER", "Authorization header format must be 'Bearer {token}'")
			return
		}
		raw := strings.TrimSpace(parts[1])
		if raw == "" {
			AbortWithError(c, http.StatusUnauthorized, "EMPTY_TOKEN", "Token cannot be empty")
			return
		}
		claims := new(VendorClaims)
		token, err := jwt.ParseWithClaims(raw, claims, func(_ *jwt.Token) (any, error) { return []byte(secret), nil }, jwt.WithValidMethods([]string{jwt.SigningMethodHS256.Alg()}), jwt.WithExpirationRequired())
		if err != nil || !token.Valid {
			AbortWithError(c, http.StatusUnauthorized, "INVALID_TOKEN", "Invalid or expired token")
			return
		}
		if claims.Role != "vendor" || claims.VendorID <= 0 {
			AbortWithError(c, http.StatusForbidden, "FORBIDDEN", "Vendor access required")
			return
		}
		c.Set("vendor_id", claims.VendorID)
		c.Next()
	}
}

func GetVendorIDFromContext(c *gin.Context) (int64, bool) {
	v, exists := c.Get("vendor_id")
	id, ok := v.(int64)
	return id, exists && ok && id > 0
}

// VendorConsumerProof runs the normal user authentication chain with the
// consumer's proof after the vendor session has already been authenticated.
func VendorConsumerProof(c *gin.Context) {
	var proof struct {
		AccessToken string `json:"access_token"`
	}
	c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, 16<<10)
	if c.ShouldBindJSON(&proof) != nil || strings.TrimSpace(proof.AccessToken) == "" || strings.ContainsAny(proof.AccessToken, "\r\n") {
		AbortWithError(c, http.StatusBadRequest, "INVALID_USER_PROOF", "请先验证调用账户")
		return
	}
	original := c.GetHeader("Authorization")
	defer c.Request.Header.Set("Authorization", original)
	c.Request.Header.Set("Authorization", "Bearer "+strings.TrimSpace(proof.AccessToken))
	c.Next()
}
