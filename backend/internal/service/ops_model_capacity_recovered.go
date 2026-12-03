package service

import (
	"context"
	"sort"
	"strconv"
	"strings"
	"time"
)

func modelCapacityModels(a *Account, requested string) []string {
	if requested != "" {
		return []string{requested}
	}
	mapping := a.GetModelMapping()
	if len(mapping) == 0 {
		return []string{"*"}
	}
	models := make([]string, 0, len(mapping))
	for k := range mapping {
		if name := strings.TrimSpace(k); name != "" {
			models = append(models, name)
		}
	}
	sort.Strings(models)
	return models
}

// capacityProxyAvailable reads the stored health assessment for the dashboard.
func capacityProxyAvailable(a *Account, now time.Time) bool {
	if a.ProxyID == nil {
		return a.Proxy == nil
	}
	p := a.Proxy
	if p == nil || (p.Status != "" && p.Status != StatusActive) || p.IsExpired(now) {
		return false
	}
	switch strings.ToLower(strings.TrimSpace(p.HealthStatus)) {
	case "frozen", "degraded":
		return false
	case "unknown":
		if p.LastSuccessAt == nil || (p.LastFailureAt != nil && p.LastFailureAt.After(*p.LastSuccessAt)) {
			return false
		}
	}
	return true
}

func modelCapacityBlockedReason(ctx context.Context, a *Account, model string, now time.Time) string {
	if a == nil {
		return "account_nil"
	}
	if a.Status != StatusActive {
		return "account_inactive"
	}
	if !a.Schedulable {
		return "unschedulable"
	}
	if a.AutoPauseOnExpired && a.ExpiresAt != nil && !now.Before(*a.ExpiresAt) {
		return "expired"
	}
	if !capacityProxyAvailable(a, now) {
		return "proxy_health_unavailable"
	}
	if a.RateLimitResetAt != nil && now.Before(*a.RateLimitResetAt) {
		return "model_rate_limited"
	}
	if a.OverloadUntil != nil && now.Before(*a.OverloadUntil) {
		return "overloaded"
	}
	if a.TempUnschedulableUntil != nil && now.Before(*a.TempUnschedulableUntil) {
		if why := strings.TrimSpace(a.TempUnschedulableReason); why != "" {
			return why
		}
		return "temp_unschedulable"
	}
	if (a.Type == AccountTypeAPIKey || a.Type == AccountTypeBedrock) && a.IsQuotaExceeded() {
		return "quota_exceeded"
	}
	if model != "*" && !supportsOpenAIRequestModel(a, model, false) {
		return "model_not_supported"
	}
	return ""
}

func addGroupModelCapacity(byKey map[string]*GroupModelCapacity, g *Group, a *Account, model string, now time.Time, ctx context.Context) {
	var id int64
	name, platform := "ungrouped", a.Platform
	if g != nil {
		id = g.ID
		name = g.Name
		if g.Platform != "" {
			platform = g.Platform
		}
	}
	key := strings.Join([]string{strconv.FormatInt(id, 10), model}, "\x00")
	item := byKey[key]
	if item == nil {
		item = &GroupModelCapacity{GroupID: id, GroupName: name, Platform: platform, Model: model, BlockedReasonCounts: map[string]int64{}}
		byKey[key] = item
	}
	item.TotalAccounts++
	if reason := modelCapacityBlockedReason(ctx, a, model, now); reason != "" {
		item.BlockedReasonCounts[reason]++
	} else {
		item.SchedulableAccounts++
	}
}

func (s *OpsService) GetModelCapacityStats(ctx context.Context, platform string, groupID *int64, model string) ([]*GroupModelCapacity, *time.Time, error) {
	if err := s.RequireMonitoringEnabled(ctx); err != nil {
		return nil, nil, err
	}
	accounts, err := s.listAllAccountsForOps(ctx, platform, groupID)
	if err != nil {
		return nil, nil, err
	}
	model = strings.TrimSpace(model)
	now := time.Now()
	byKey := make(map[string]*GroupModelCapacity)
	for i := range accounts {
		a := &accounts[i]
		if groupID != nil && *groupID > 0 {
			present := false
			for _, g := range a.Groups {
				if g != nil && g.ID == *groupID {
					present = true
					break
				}
			}
			if !present {
				continue
			}
		}
		for _, name := range modelCapacityModels(a, model) {
			if len(a.Groups) == 0 {
				addGroupModelCapacity(byKey, nil, a, name, now, ctx)
				continue
			}
			for _, g := range a.Groups {
				if g == nil || (groupID != nil && *groupID > 0 && g.ID != *groupID) {
					continue
				}
				addGroupModelCapacity(byKey, g, a, name, now, ctx)
			}
		}
	}
	rows := make([]*GroupModelCapacity, 0, len(byKey))
	for _, item := range byKey {
		item.SingleAccountRisk = item.SchedulableAccounts == 1
		item.ZeroCapacity = item.SchedulableAccounts == 0
		if item.BlockedReasonCounts == nil {
			item.BlockedReasonCounts = map[string]int64{}
		}
		rows = append(rows, item)
	}
	sort.Slice(rows, func(i, j int) bool {
		if rows[i].GroupID != rows[j].GroupID {
			return rows[i].GroupID < rows[j].GroupID
		}
		return rows[i].Model < rows[j].Model
	})
	return rows, &now, nil
}
