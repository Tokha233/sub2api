package securityaudit

import (
	"context"
	"fmt"
	"strconv"
	"strings"
	"time"
)

type ModerationLogItem struct {
	ID                int64     `json:"id"`
	CreatedAt         time.Time `json:"created_at"`
	TraceID           string    `json:"trace_id"`
	RequestID         string    `json:"request_id,omitempty"`
	ClientID          string    `json:"client_id,omitempty"`
	ClientName        string    `json:"client_name,omitempty"`
	UserID            *int64    `json:"user_id,omitempty"`
	UserEmail         string    `json:"user_email,omitempty"`
	Model             string    `json:"model"`
	Endpoint          string    `json:"endpoint,omitempty"`
	Protocol          string    `json:"protocol,omitempty"`
	Provider          string    `json:"provider,omitempty"`
	Decision          string    `json:"decision"`
	Flagged           bool      `json:"flagged"`
	Categories        []string  `json:"categories"`
	MatchedCategories []string  `json:"matched_categories,omitempty"`
	PolicyReason      string    `json:"policy_reason,omitempty"`
	LatencyMS         int       `json:"latency_ms"`
	RiskLevel         string    `json:"risk_level,omitempty"`
	Action            string    `json:"action,omitempty"`
}

type ModerationLogCursor struct {
	At time.Time `json:"at"`
	ID int64     `json:"id"`
}

type ModerationLogPage struct {
	Items      []ModerationLogItem  `json:"items"`
	Limit      int                  `json:"limit"`
	HasMore    bool                 `json:"has_more"`
	NextCursor *ModerationLogCursor `json:"next_cursor"`
}

type moderationLogReader interface {
	ListModerationLogs(context.Context, ModerationLogFilter, *ModerationLogCursor, int) (*ModerationLogPage, error)
}

func (s *PromptService) ListModerationLogs(ctx context.Context, f ModerationLogFilter, cursor *ModerationLogCursor, limit int) (*ModerationLogPage, error) {
	return s.repo.ListModerationLogs(ctx, f, cursor, limit)
}

func moderationLogFromEvent(e *Event) ModerationLogItem {
	s := e.Snapshot
	item := ModerationLogItem{
		ID: e.ID, CreatedAt: e.CreatedAt, TraceID: s.RequestID, RequestID: s.RequestID,
		ClientName: s.APIKeyNameSnapshot, UserEmail: s.UserEmailSnapshot,
		Model: s.Model, Endpoint: s.Endpoint, Protocol: s.Protocol, Provider: s.Provider,
		Decision: "allow", Flagged: e.Decision != EventPass,
		Categories: append([]string(nil), e.Categories...), MatchedCategories: e.MatchedScanners,
		LatencyMS: e.LatencyMS, RiskLevel: string(e.RiskLevel), Action: string(e.Action),
	}
	if item.ClientName == "" {
		item.ClientName = s.UsernameSnapshot
	}
	if s.UserID > 0 {
		item.UserID = &s.UserID
	}
	if s.APIKeyID > 0 {
		item.ClientID = strconv.FormatInt(s.APIKeyID, 10)
	}
	if e.Decision == EventCritical || e.Action == ActionBlock {
		item.Decision = "block"
	}
	if len(e.MatchedScanners) > 0 {
		item.PolicyReason = e.MatchedScanners[0]
	} else if len(e.Categories) > 0 {
		item.PolicyReason = e.Categories[0]
	}
	return item
}

func (r *PostgreSQLRepository) ListModerationLogs(ctx context.Context, f ModerationLogFilter, cursor *ModerationLogCursor, limit int) (*ModerationLogPage, error) {
	if limit < 1 {
		limit = 50
	}
	if limit > 100 {
		limit = 100
	}
	result := &ModerationLogPage{Limit: limit, Items: make([]ModerationLogItem, 0, limit)}
	var conditions []string
	var args []any
	bind := func(value any) string {
		args = append(args, value)
		return fmt.Sprintf("$%d", len(args))
	}
	if trace := strings.TrimSpace(f.TraceID); trace != "" {
		conditions = append(conditions, "e.request_id="+bind(trace))
	}
	if client := strings.TrimSpace(f.ClientID); client != "" {
		id, err := strconv.ParseInt(client, 10, 64)
		if err != nil || id <= 0 {
			return result, nil
		}
		conditions = append(conditions, "e.api_key_id="+bind(id))
	}
	switch strings.ToLower(strings.TrimSpace(f.Decision)) {
	case "allow":
		conditions = append(conditions, "e.decision IN ('pass','flag')")
	case "block":
		conditions = append(conditions, "(e.decision='critical' OR e.action='Block')")
	}
	if f.Flagged != nil {
		if *f.Flagged {
			conditions = append(conditions, "e.decision<>'pass'")
		} else {
			conditions = append(conditions, "e.decision='pass'")
		}
	}
	if model := strings.TrimSpace(f.Model); model != "" {
		conditions = append(conditions, "e.model="+bind(model))
	}
	if f.DateFrom != nil {
		conditions = append(conditions, "e.created_at >= "+bind(*f.DateFrom))
	}
	if f.DateTo != nil {
		conditions = append(conditions, "e.created_at <= "+bind(*f.DateTo))
	}
	if cursor != nil {
		conditions = append(conditions, "(e.created_at,e.id) < ("+bind(cursor.At)+","+bind(cursor.ID)+")")
	}
	query := "SELECT " + eventColumns("e") + " FROM prompt_audit_events e"
	if len(conditions) > 0 {
		query += " WHERE " + strings.Join(conditions, " AND ")
	}
	query += " ORDER BY e.created_at DESC,e.id DESC LIMIT " + bind(limit+1)
	rows, err := r.db.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	for rows.Next() {
		event, err := scanEvent(rows)
		if err != nil {
			return nil, err
		}
		if len(result.Items) == limit {
			last := result.Items[limit-1]
			result.HasMore = true
			result.NextCursor = &ModerationLogCursor{At: last.CreatedAt, ID: last.ID}
			break
		}
		result.Items = append(result.Items, moderationLogFromEvent(event))
	}
	return result, rows.Err()
}
