package securityaudit

import (
	"strconv"
	"strings"

	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
	"github.com/Wei-Shaw/sub2api/internal/pkg/response"
	"github.com/gin-gonic/gin"
)

func (h *PromptAdminHandler) ListModerationLogs(c *gin.Context) {
	reader, ok := h.service.(moderationLogReader)
	if !ok {
		response.InternalError(c, "Moderation log service unavailable")
		return
	}
	limit, err := positiveIntQuery(c, "limit", 50, 100)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	filter, cursor, err := moderationLogFilterFromQuery(c)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	page, err := reader.ListModerationLogs(c.Request.Context(), filter, cursor, limit)
	if err != nil {
		response.ErrorFrom(c, err)
		return
	}
	response.Success(c, page)
}

func moderationLogFilterFromQuery(c *gin.Context) (ModerationLogFilter, *ModerationLogCursor, error) {
	f := ModerationLogFilter{TraceID: c.Query("trace_id"), ClientID: c.Query("client_id"), Decision: c.Query("decision"), Model: c.Query("model")}
	if _, ok := c.GetQueryArray("error_code"); ok {
		return f, nil, infraerrors.BadRequest("moderation_logs_unsupported_error_code", "审核日志不支持错误码筛选")
	}
	if _, ok := c.GetQueryArray("upstream_status"); ok {
		return f, nil, infraerrors.BadRequest("moderation_logs_unsupported_upstream_status", "审核日志不支持上游状态码筛选")
	}
	switch f.Decision {
	case "", "allow", "block":
	case "error":
		return f, nil, infraerrors.BadRequest("moderation_logs_unsupported_error_decision", "审核日志不支持错误结果筛选")
	default:
		return f, nil, infraerrors.BadRequest("moderation_logs_invalid_decision", "审核日志结果筛选无效")
	}
	if v := strings.TrimSpace(c.Query("date_from")); v != "" {
		f.DateFrom = parseTimeQuery(v)
		if f.DateFrom == nil {
			return f, nil, infraerrors.BadRequest("moderation_logs_invalid_date_from", "审核日志开始时间无效")
		}
	}
	if v := strings.TrimSpace(c.Query("date_to")); v != "" {
		f.DateTo = parseTimeQuery(v)
		if f.DateTo == nil {
			return f, nil, infraerrors.BadRequest("moderation_logs_invalid_date_to", "审核日志结束时间无效")
		}
	}
	if v := strings.TrimSpace(c.Query("flagged")); v != "" {
		b, err := strconv.ParseBool(v)
		if err != nil {
			return f, nil, infraerrors.BadRequest("moderation_logs_invalid_flagged", "审核日志 flagged 筛选无效")
		}
		f.Flagged = &b
	}
	at, id := strings.TrimSpace(c.Query("cursor_at")), strings.TrimSpace(c.Query("cursor_id"))
	if at == "" && id == "" {
		return f, nil, nil
	}
	cursorAt := parseTimeQuery(at)
	cursorID, err := strconv.ParseInt(id, 10, 64)
	if cursorAt == nil || err != nil || cursorID < 1 {
		return f, nil, infraerrors.BadRequest("moderation_logs_invalid_cursor", "审核日志游标无效")
	}
	return f, &ModerationLogCursor{At: *cursorAt, ID: cursorID}, nil
}
