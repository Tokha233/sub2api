package admin

import (
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/gin-gonic/gin"
	"strconv"
)

type ClaudeOpenAIModelMappingHandler struct {
	s *service.ClaudeOpenAIModelMappingService
}

func NewClaudeOpenAIModelMappingHandler(s *service.ClaudeOpenAIModelMappingService) *ClaudeOpenAIModelMappingHandler {
	return &ClaudeOpenAIModelMappingHandler{s: s}
}
func mappingPathID(c *gin.Context) (int64, bool) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "invalid id")
		return 0, false
	}
	return id, true
}
func (h *ClaudeOpenAIModelMappingHandler) List(c *gin.Context) {
	items, err := h.s.ListMappings(c.Request.Context())
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, items)
}
func (h *ClaudeOpenAIModelMappingHandler) Create(c *gin.Context) {
	var in service.CreateMappingRequest
	if err := c.ShouldBindJSON(&in); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	v, err := h.s.CreateMapping(c.Request.Context(), in)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	response.Success(c, v)
}
func (h *ClaudeOpenAIModelMappingHandler) Update(c *gin.Context) {
	id, ok := mappingPathID(c)
	if !ok {
		return
	}
	var in service.UpdateMappingRequest
	if err := c.ShouldBindJSON(&in); err != nil {
		response.BadRequest(c, "invalid request: "+err.Error())
		return
	}
	v, err := h.s.UpdateMapping(c.Request.Context(), id, in)
	if err != nil {
		response.BadRequest(c, err.Error())
		return
	}
	response.Success(c, v)
}
func (h *ClaudeOpenAIModelMappingHandler) Delete(c *gin.Context) {
	id, ok := mappingPathID(c)
	if !ok {
		return
	}
	if err := h.s.DeleteMapping(c.Request.Context(), id); err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, gin.H{"message": "deleted"})
}
