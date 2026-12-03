package service

import (
	"context"
	"fmt"
	"sort"
	"time"
)

type AccountLifecycleRepository interface {
	GetLifecycleStats(context.Context, any, any) (*AccountLifecycleStats, error)
}

type AccountLifecycleService struct{ repo AccountLifecycleRepository }

func NewAccountLifecycleService(repo AccountLifecycleRepository) *AccountLifecycleService {
	return &AccountLifecycleService{repo: repo}
}

func (s *AccountLifecycleService) GetLifecycleStatsWithFilters(ctx context.Context, period string, from, to *time.Time, filters AccountLifecycleFilters) (*AccountLifecycleStats, error) {
	now := time.Now().UTC()
	var start, end time.Time
	switch period {
	case "7d":
		start, end = now.AddDate(0, 0, -7), now
	case "", "30d":
		start, end = now.AddDate(0, 0, -30), now
	case "custom":
		if from == nil || to == nil {
			return nil, fmt.Errorf("start and end are required for custom range")
		}
		start, end = from.UTC(), to.UTC()
		if !end.After(start) {
			return nil, fmt.Errorf("end must be after start")
		}
	default:
		return nil, fmt.Errorf("unsupported time range %q: use 7d, 30d, or custom", period)
	}
	if filtered, ok := s.repo.(interface {
		GetLifecycleStatsWithFilters(context.Context, time.Time, time.Time, AccountLifecycleFilters) (*AccountLifecycleStats, error)
	}); ok {
		stats, err := filtered.GetLifecycleStatsWithFilters(ctx, start, end, filters)
		if err != nil {
			return nil, err
		}
		stats.StartAt, stats.EndAt = start, end
		return stats, nil
	}
	if filters != (AccountLifecycleFilters{}) {
		return nil, fmt.Errorf("filtered lifecycle stats are not supported")
	}
	stats, err := s.repo.GetLifecycleStats(ctx, start, end)
	if err != nil {
		return nil, err
	}
	stats.StartAt, stats.EndAt = start, end
	return stats, nil
}

func (s *AccountLifecycleService) GetLifecycleStats(ctx context.Context, period string, start, end *time.Time) (*AccountLifecycleStats, error) {
	return s.GetLifecycleStatsWithFilters(ctx, period, start, end, AccountLifecycleFilters{})
}

type vendorAccumulator struct {
	stat          AccountLifecycleVendorStat
	lifespanTotal float64
}

func lifecycleRatio(n, d int) float64 {
	if d <= 0 {
		return 0
	}
	return float64(n) / float64(d)
}
func lifecycleCostRatio(part, total float64) *float64 {
	if total <= 0 {
		return nil
	}
	v := part / total
	return &v
}

func lifecycleCostBandIndex(v float64) int {
	switch {
	case v <= 0:
		return 0
	case v <= 1:
		return 1
	case v <= 10:
		return 2
	case v <= 100:
		return 3
	case v <= 1000:
		return 4
	default:
		return 5
	}
}
func lifecycleSurvivalBandIndex(h float64) int {
	switch {
	case h < 24:
		return 0
	case h < 7*24:
		return 1
	case h < 30*24:
		return 2
	case h < 90*24:
		return 3
	default:
		return 4
	}
}

// BuildAccountLifecycleAnalytics aggregates a creation cohort. The reporting window
// bounds displayed lifespan. A recovery counts as observed after its actual reset time.
func BuildAccountLifecycleAnalytics(rows []AccountLifecycleAnalyticsRow, end, now time.Time, mode AccountLifecycleCostMode) AccountLifecycleStats {
	if mode != "inclusive" {
		mode = "billable"
	}
	stats := AccountLifecycleStats{CostMode: mode, AvgSurvivalHours: -1, AvgFirstRLHours: -1, AvgRecoveryHours: -1, AvgLifespanHours: -1}
	for _, label := range []string{"$0", "$0–1", "$1–10", "$10–100", "$100–1k", "$1k+"} {
		stats.CostDistribution = append(stats.CostDistribution, AccountLifecycleCostBand{Label: label})
	}
	for _, label := range []string{"<24 小时", "1–7 天", "7–30 天", "30–90 天", "90 天+"} {
		stats.SurvivalDistribution = append(stats.SurvivalDistribution, AccountLifecycleSurvivalBand{Label: label})
	}
	vendors := map[int64]*vendorAccumulator{}
	groups := map[int64]*groupAnalyticsAccumulator{}
	var survival, firstRL, recovery, lifespan float64
	for _, row := range rows {
		stats.TotalCreated++
		cost := row.AccountCost
		if mode == "inclusive" {
			cost = row.AccountCostIncludingZeroOutput
		}
		stats.TotalCost += cost
		stats.TotalCostIncludingZeroOutput += row.AccountCostIncludingZeroOutput
		band := &stats.CostDistribution[lifecycleCostBandIndex(cost)]
		band.AccountCount++
		band.TotalCost += cost
		banned := row.Status == "disabled" || row.Status == "error"
		if banned {
			stats.TotalBanned++
			if row.UpdatedAt.After(row.CreatedAt) {
				survival += row.UpdatedAt.Sub(row.CreatedAt).Hours()
				stats.SurvivalSampleSize++
			}
		}
		limited := row.RateLimitedAt != nil && row.RateLimitedAt.After(row.CreatedAt)
		if limited {
			firstRL += row.RateLimitedAt.Sub(row.CreatedAt).Hours()
			stats.FirstRLSampleSize++
		}
		hasReset := row.RateLimitedAt != nil && row.RateLimitResetAt != nil && row.RateLimitResetAt.After(*row.RateLimitedAt)
		var resetHours float64
		recovered := false
		if hasReset {
			resetHours = row.RateLimitResetAt.Sub(*row.RateLimitedAt).Hours()
			recovery += resetHours
			stats.RecoverySampleSize++
			recovered = !row.RateLimitResetAt.After(now)
			if recovered {
				stats.RecoveredCount++
			}
		}
		observedEnd := end
		if observedEnd.After(now) {
			observedEnd = now
		}
		if banned && row.UpdatedAt.Before(observedEnd) {
			observedEnd = row.UpdatedAt
		}
		if observedEnd.Before(row.CreatedAt) {
			observedEnd = row.CreatedAt
		}
		hours := observedEnd.Sub(row.CreatedAt).Hours()
		lifespan += hours
		stats.LifespanSampleSize++
		stats.SurvivalDistribution[lifecycleSurvivalBandIndex(hours)].AccountCount++
		var vendorID int64
		vendorName := row.VendorName
		if row.VendorID != nil {
			vendorID = *row.VendorID
		}
		if vendorName == "" {
			vendorName = "未分配"
		}
		v := vendors[vendorID]
		if v == nil {
			v = &vendorAccumulator{stat: AccountLifecycleVendorStat{VendorID: row.VendorID, VendorName: vendorName}}
			vendors[vendorID] = v
		}
		v.stat.TotalCreated++
		if banned {
			v.stat.TotalBanned++
		}
		v.stat.TotalCost += cost
		v.stat.TotalCostIncludingZeroOutput += row.AccountCostIncludingZeroOutput
		v.lifespanTotal += hours
		v.stat.LifespanSampleSize++
		for _, g := range row.Groups {
			group := groups[g.ID]
			if group == nil {
				group = &groupAnalyticsAccumulator{stat: AccountLifecycleGroupStat{GroupID: g.ID, GroupName: g.Name, AvgRecoveryHours: -1}}
				groups[g.ID] = group
			}
			group.stat.TotalCreated++
			if banned {
				group.stat.TotalBanned++
			}
			if limited {
				group.stat.FirstRLSampleSize++
			}
			if hasReset {
				group.recoveryTotal += resetHours
				group.stat.RecoverySampleSize++
			}
			if recovered {
				group.stat.RecoveredCount++
			}
		}
	}
	if stats.SurvivalSampleSize > 0 {
		stats.AvgSurvivalHours = survival / float64(stats.SurvivalSampleSize)
	}
	if stats.FirstRLSampleSize > 0 {
		stats.AvgFirstRLHours = firstRL / float64(stats.FirstRLSampleSize)
	}
	if stats.RecoverySampleSize > 0 {
		stats.AvgRecoveryHours = recovery / float64(stats.RecoverySampleSize)
	}
	if stats.LifespanSampleSize > 0 {
		stats.AvgLifespanHours = lifespan / float64(stats.LifespanSampleSize)
	}
	stats.RecoveryRate = lifecycleRatio(stats.RecoveredCount, stats.FirstRLSampleSize)
	if stats.TotalCreated > 0 {
		stats.AverageCostPerAccount = stats.TotalCost / float64(stats.TotalCreated)
	}
	for i := range stats.CostDistribution {
		b := &stats.CostDistribution[i]
		b.Ratio = lifecycleRatio(b.AccountCount, stats.TotalCreated)
		b.CostRatio = lifecycleCostRatio(b.TotalCost, stats.TotalCost)
	}
	for i := range stats.SurvivalDistribution {
		b := &stats.SurvivalDistribution[i]
		b.Ratio = lifecycleRatio(b.AccountCount, stats.TotalCreated)
	}
	for _, v := range vendors {
		v.stat.AccountRatio = lifecycleRatio(v.stat.TotalCreated, stats.TotalCreated)
		v.stat.CostRatio = lifecycleCostRatio(v.stat.TotalCost, stats.TotalCost)
		if v.stat.LifespanSampleSize > 0 {
			v.stat.AvgLifespanHours = v.lifespanTotal / float64(v.stat.LifespanSampleSize)
		}
		stats.ByVendor = append(stats.ByVendor, v.stat)
	}
	sort.Slice(stats.ByVendor, func(i, j int) bool {
		a, b := stats.ByVendor[i], stats.ByVendor[j]
		if a.TotalCost == b.TotalCost {
			return a.VendorName < b.VendorName
		}
		return a.TotalCost > b.TotalCost
	})
	for _, g := range groups {
		if g.stat.RecoverySampleSize > 0 {
			g.stat.AvgRecoveryHours = g.recoveryTotal / float64(g.stat.RecoverySampleSize)
		}
		stats.ByGroup = append(stats.ByGroup, g.stat)
	}
	sort.Slice(stats.ByGroup, func(i, j int) bool { return stats.ByGroup[i].GroupID < stats.ByGroup[j].GroupID })
	return stats
}
