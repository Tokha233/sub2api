package admin

import (
	"net/http"
	"strconv"

	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
)

type PolicyTemplateHandler struct {
	s *service.PolicyTemplateService
}

func NewPolicyTemplateHandler(s *service.PolicyTemplateService) *PolicyTemplateHandler {
	return &PolicyTemplateHandler{s: s}
}

func parsePolicyTemplateID(c *gin.Context) (int64, bool) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil || id <= 0 {
		response.ErrorWithDetails(c, http.StatusBadRequest, "invalid policy template id", "INVALID_POLICY_TEMPLATE_ID", nil)
		return 0, false
	}
	return id, true
}

func (h *PolicyTemplateHandler) List(c *gin.Context) {
	rows, err := h.s.List(c.Request.Context())
	if !response.ErrorFrom(c, err) {
		response.Success(c, gin.H{"items": rows})
	}
}

func (h *PolicyTemplateHandler) Get(c *gin.Context) {
	id, ok := parsePolicyTemplateID(c)
	if !ok {
		return
	}
	t, err := h.s.GetByID(c.Request.Context(), id)
	if !response.ErrorFrom(c, err) {
		response.Success(c, t)
	}
}

func (h *PolicyTemplateHandler) Create(c *gin.Context) {
	var in service.CreatePolicyTemplateRequest
	if err := c.ShouldBindJSON(&in); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	t, err := h.s.Create(c.Request.Context(), in)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	response.Success(c, t)
}

func (h *PolicyTemplateHandler) Update(c *gin.Context) {
	id, ok := parsePolicyTemplateID(c)
	if !ok {
		return
	}
	var in service.UpdatePolicyTemplateRequest
	if err := c.ShouldBindJSON(&in); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	t, err := h.s.Update(c.Request.Context(), id, in)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	response.Success(c, t)
}

func (h *PolicyTemplateHandler) UpdatePatch(c *gin.Context) { h.Update(c) }
func (h *PolicyTemplateHandler) SetDefault(c *gin.Context) {
	id, ok := parsePolicyTemplateID(c)
	if !ok {
		return
	}
	t, err := h.s.SetDefault(c.Request.Context(), id)
	if !response.ErrorFrom(c, err) {
		response.Success(c, t)
	}
}

func (h *PolicyTemplateHandler) Delete(c *gin.Context) {
	id, ok := parsePolicyTemplateID(c)
	if !ok {
		return
	}
	if !response.ErrorFrom(c, h.s.Delete(c.Request.Context(), id)) {
		response.Success(c, gin.H{"message": "deleted"})
	}
}
