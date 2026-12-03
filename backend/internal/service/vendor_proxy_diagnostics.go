package service

import (
	"context"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

// EnrichVendorProxySummaries merges probe data for the already selected proxy IDs.
func (s *adminServiceImpl) EnrichVendorProxySummaries(ctx context.Context, items []*model.VendorProxySummary) {
	if len(items) == 0 {
		return
	}
	ids := make([]int64, 0, len(items))
	byID := make(map[int64]*model.VendorProxySummary, len(items))
	for _, p := range items {
		ids = append(ids, p.ID)
		byID[p.ID] = p
	}
	proxies, err := s.proxyRepo.ListByIDs(ctx, ids)
	if err != nil {
		return
	}
	var probes map[int64]*ProxyLatencyInfo
	if s.proxyLatencyCache != nil {
		probes, _ = s.proxyLatencyCache.GetProxyLatencies(ctx, ids)
	}
	for i := range proxies {
		p := &proxies[i]
		out := byID[p.ID]
		if out == nil {
			continue
		}
		available := p.IsSchedulableForRouting()
		out.RoutingAvailable = &available
		out.HealthStatus = p.HealthStatus
		probe := probes[p.ID]
		if probe == nil {
			continue
		}
		if probe.Success {
			out.LatencyStatus = "success"
			out.LatencyMs = probe.LatencyMs
		} else {
			out.LatencyStatus = "failed"
		}
		out.LatencyMessage = probe.Message
		out.IPAddress = probe.IPAddress
		out.Country = probe.Country
		out.CountryCode = probe.CountryCode
		out.Region = probe.Region
		out.City = probe.City
		out.ISP = probe.ISP
		out.Org = probe.Org
		out.ASN = probe.ASN
		out.IsMobile = probe.IsMobile
		out.IsProxy = probe.IsProxy
		out.IsHosting = probe.IsHosting
		out.IsDatacenter = probe.IsDatacenter
		out.IsResidential = probe.IsResidential
		out.IsVPN = probe.IsVPN
		out.IsTor = probe.IsTor
		out.IsCrawler = probe.IsCrawler
		out.IsAbuser = probe.IsAbuser
		out.TrustScore = probe.TrustScore
		out.AbuserScore = probe.AbuserScore
		out.RepThreat = probe.RepThreat
		out.CIDR = probe.CIDR
		out.IsBroadcast = probe.IsBroadcast
		out.ASNKind = probe.ASNKind
		out.RPKIStatus = probe.RPKIStatus
		out.IPSource = probe.IPSource
		out.CompanyType = probe.CompanyType
		out.CompanyName = probe.CompanyName
		out.DatacenterName = probe.DatacenterName
		out.Timezone = probe.Timezone
		out.RDNS = probe.RDNS
		out.RiskSource = probe.RiskSource
		out.RiskCheckedAt = probe.RiskCheckedAt
		out.PurityStatus = probe.PurityStatus
		out.PuritySummary = probe.PuritySummary
		out.PurityChecked = probe.PurityCheckedAt
		out.QualityStatus = probe.QualityStatus
		out.QualityScore = probe.QualityScore
		out.QualityGrade = probe.QualityGrade
		out.QualitySummary = probe.QualitySummary
		out.QualityChecked = probe.QualityCheckedAt
	}
}
