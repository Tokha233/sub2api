package admin

import (
	"context"
	"fmt"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/pkg/adminaccess"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

func (h *ProxyHandler) Summary(c *gin.Context) {
	ctx := c.Request.Context()
	if adminaccess.FromContext(ctx) != nil {
		response.Forbidden(c, "Proxy pool summary requires an administrator session")
		return
	}
	reader, ok := h.adminService.(interface {
		GetProxySummary(context.Context, service.ProxySummaryFilter) (service.ProxySummary, error)
	})
	if !ok {
		response.InternalError(c, "Proxy summary is unavailable")
		return
	}
	filter := service.ProxySummaryFilter{Protocol: strings.TrimSpace(c.Query("protocol")), Status: strings.TrimSpace(c.Query("status")), HealthStatus: strings.TrimSpace(c.Query("health_status")), Search: strings.TrimSpace(c.Query("search"))}
	result, err := reader.GetProxySummary(ctx, filter)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, result)
}

type assignableProxy struct {
	ID         int64  `json:"id"`
	Name       string `json:"name"`
	Host       string `json:"host"`
	Port       int    `json:"port"`
	DisplayURL string `json:"display_url"`
}

func (h *ProxyHandler) ListAssignable(c *gin.Context) {
	page, size := response.ParsePagination(c)
	proxies, total, err := h.adminService.ListProxies(c.Request.Context(), page, size, "", "", strings.TrimSpace(c.Query("q")), "id", "desc")
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	options := make([]assignableProxy, 0, len(proxies))
	for _, p := range proxies {
		options = append(options, assignableProxy{ID: p.ID, Name: p.Name, Host: p.Host, Port: p.Port, DisplayURL: fmt.Sprintf("%s://%s:%d", p.Protocol, p.Host, p.Port)})
	}
	response.Success(c, gin.H{"proxies": options, "total": total})
}
