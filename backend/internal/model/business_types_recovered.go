// Field layouts and tags reconstructed from the deployed amd64 Go type metadata.
package model

import (
	time "time"
)

type AlertDeliveryLog struct {
	ID           int64     `json:"id"`
	RuleID       *int64    `json:"rule_id"`
	ChannelID    int64     `json:"channel_id"`
	PayloadJSON  string    `json:"payload"`
	Status       string    `json:"status"`
	HTTPStatus   *int      `json:"http_status"`
	ResponseBody *string   `json:"response_body"`
	ElapsedMS    *int      `json:"elapsed_ms"`
	ErrorMsg     *string   `json:"error_msg"`
	CreatedAt    time.Time `json:"created_at"`
}

type AlertDeliveryLogFilter struct {
	ChannelID *int64
	RuleID    *int64
	Limit     int
	Offset    int
}

type AlertRule struct {
	ID           int64     `json:"id"`
	Name         string    `json:"name"`
	Type         string    `json:"type"`
	Threshold    float64   `json:"threshold"`
	WindowSecs   int       `json:"window_secs"`
	CooldownSecs int       `json:"cooldown_secs"`
	ChannelIDs   []int64   `json:"channel_ids"`
	Enabled      bool      `json:"enabled"`
	CreatedAt    time.Time `json:"created_at"`
	UpdatedAt    time.Time `json:"updated_at"`
}

type AlertWebhookChannel struct {
	ID          int64             `json:"id"`
	Name        string            `json:"name"`
	Type        string            `json:"type"`
	URL         string            `json:"url"`
	HeadersJSON map[string]string `json:"headers"`
	Enabled     bool              `json:"enabled"`
	CreatedAt   time.Time         `json:"created_at"`
	UpdatedAt   time.Time         `json:"updated_at"`
}

type ContainerStat struct {
	Name           string
	Image          string
	Status         string
	StatsAvailable bool
	CPUPercent     float64
	MemUsed        uint64
	MemLimit       uint64
}

type DiskStat struct {
	Mountpoint string
	Total      uint64
	Used       uint64
	Free       uint64
	UsedPct    float64
}

type HostMetrics struct {
	CollectionScope string
	Availability    map[string]string
	Hostname        string
	OS              string
	KernelVersion   string
	UptimeSeconds   int64
	CPUPercent      float64
	CPUCores        int
	LoadAvg1        float64
	LoadAvg5        float64
	LoadAvg15       float64
	MemTotal        uint64
	MemUsed         uint64
	MemFree         uint64
	MemCached       uint64
	SwapTotal       uint64
	SwapUsed        uint64
	Disks           []DiskStat
	NetworkIn       uint64
	NetworkOut      uint64
	Containers      []ContainerStat
	CollectedAt     time.Time
}
