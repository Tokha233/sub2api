package service

import (
	"context"
	"errors"
	"strings"
	"time"
)

type ProxySummary struct {
	Total                 int       `json:"total"`
	Routable              int       `json:"routable"`
	Unavailable           int       `json:"unavailable"`
	ExpiringSoon          int       `json:"expiring_soon"`
	Expired               int       `json:"expired"`
	AffectedAccounts      int64     `json:"affected_accounts"`
	BoundAccounts         int64     `json:"bound_accounts"`
	BackupCoveredAccounts int64     `json:"backup_covered_accounts"`
	SampledAt             time.Time `json:"sampled_at"`
}

type ProxySummaryFilter struct {
	Protocol     string
	Status       string
	HealthStatus string
	Search       string
}

func BuildProxySummary(proxies []Proxy, counts map[int64]int64, filter ProxySummaryFilter, now time.Time) ProxySummary {
	byID := make(map[int64]Proxy, len(proxies))
	for i := range proxies {
		byID[proxies[i].ID] = proxies[i]
	}
	summary := ProxySummary{SampledAt: now}
	soon := now.Add(7 * 24 * time.Hour)
	for i := range proxies {
		p := &proxies[i]
		if (filter.Protocol != "" && p.Protocol != filter.Protocol) ||
			(filter.Status != "" && p.Status != filter.Status) ||
			(filter.HealthStatus != "" && p.HealthStatus != filter.HealthStatus) ||
			(filter.Search != "" && !strings.Contains(strings.ToLower(p.Name), strings.ToLower(filter.Search))) {
			continue
		}
		bound := counts[p.ID]
		summary.Total++
		summary.BoundAccounts += bound
		if proxyUsableForFallback(p, now) {
			summary.Routable++
		} else {
			summary.Unavailable++
			summary.AffectedAccounts += bound
		}
		if p.IsExpired(now) {
			summary.Expired++
		} else if p.ExpiresAt != nil && !p.ExpiresAt.After(soon) {
			summary.ExpiringSoon++
		}
		if target, change := ResolveProxyFallbackTarget(*p, byID, now); change && target != nil {
			summary.BackupCoveredAccounts += bound
		}
	}
	return summary
}

func (s *adminServiceImpl) GetProxySummary(ctx context.Context, filter ProxySummaryFilter) (ProxySummary, error) {
	repo, ok := s.proxyRepo.(interface {
		ProxySummarySnapshot(context.Context) ([]Proxy, map[int64]int64, error)
	})
	if !ok {
		return ProxySummary{}, errors.New("proxy summary repository is unavailable")
	}
	proxies, counts, err := repo.ProxySummarySnapshot(ctx)
	if err != nil {
		return ProxySummary{}, err
	}
	return BuildProxySummary(proxies, counts, filter, time.Now()), nil
}
