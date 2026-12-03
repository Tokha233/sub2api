package service

import (
	"context"
	"time"
)

type ProxyLatencyInfo struct {
	Success          bool      `json:"success"`
	LatencyMs        *int64    `json:"latency_ms,omitempty"`
	Message          string    `json:"message,omitempty"`
	IPAddress        string    `json:"ip_address,omitempty"`
	Country          string    `json:"country,omitempty"`
	CountryCode      string    `json:"country_code,omitempty"`
	Region           string    `json:"region,omitempty"`
	City             string    `json:"city,omitempty"`
	ISP              string    `json:"isp,omitempty"`
	Org              string    `json:"org,omitempty"`
	ASN              string    `json:"asn,omitempty"`
	IsMobile         bool      `json:"is_mobile"`
	IsProxy          bool      `json:"is_proxy"`
	IsHosting        bool      `json:"is_hosting"`
	IsDatacenter     bool      `json:"is_datacenter"`
	IsResidential    *bool     `json:"is_residential,omitempty"`
	IsVPN            bool      `json:"is_vpn"`
	IsTor            bool      `json:"is_tor"`
	IsCrawler        bool      `json:"is_crawler"`
	IsAbuser         bool      `json:"is_abuser"`
	TrustScore       *int      `json:"trust_score,omitempty"`
	AbuserScore      string    `json:"abuser_score,omitempty"`
	RepThreat        *int      `json:"rep_threat,omitempty"`
	CIDR             string    `json:"cidr,omitempty"`
	IsBroadcast      *bool     `json:"is_broadcast,omitempty"`
	ASNKind          string    `json:"asn_kind,omitempty"`
	RPKIStatus       string    `json:"rpki_status,omitempty"`
	IPSource         string    `json:"ip_source,omitempty"`
	CompanyType      string    `json:"company_type,omitempty"`
	CompanyName      string    `json:"company_name,omitempty"`
	DatacenterName   string    `json:"datacenter_name,omitempty"`
	Timezone         string    `json:"timezone,omitempty"`
	RDNS             string    `json:"rdns,omitempty"`
	RiskSource       string    `json:"risk_source,omitempty"`
	RiskCheckedAt    *int64    `json:"risk_checked_at,omitempty"`
	PurityStatus     string    `json:"purity_status,omitempty"`
	PuritySummary    string    `json:"purity_summary,omitempty"`
	PurityCheckedAt  *int64    `json:"purity_checked_at,omitempty"`
	QualityStatus    string    `json:"quality_status,omitempty"`
	QualityScore     *int      `json:"quality_score,omitempty"`
	QualityGrade     string    `json:"quality_grade,omitempty"`
	QualitySummary   string    `json:"quality_summary,omitempty"`
	QualityCheckedAt *int64    `json:"quality_checked_at,omitempty"`
	QualityCFRay     string    `json:"quality_cf_ray,omitempty"`
	UpdatedAt        time.Time `json:"updated_at"`
}

type ProxyLatencyCache interface {
	GetProxyLatencies(ctx context.Context, proxyIDs []int64) (map[int64]*ProxyLatencyInfo, error)
	SetProxyLatency(ctx context.Context, proxyID int64, info *ProxyLatencyInfo) error
}
