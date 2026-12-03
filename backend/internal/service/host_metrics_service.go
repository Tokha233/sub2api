package service

import (
	"bufio"
	"context"
	"encoding/json"
	"math"
	"os"
	"os/exec"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/shirou/gopsutil/v4/disk"
)

func NewHostMetricsService() *HostMetricsService {
	get := func(key string) string { return strings.TrimSpace(os.Getenv(key)) }
	root := get("HOST_METRICS_PROC_ROOT")
	s := &HostMetricsService{cacheTTL: 5 * time.Second, procRoot: root, hostProc: root != "" && root != "/proc", hostnamePath: get("HOST_METRICS_HOSTNAME_PATH"), osReleasePath: get("HOST_METRICS_OS_RELEASE_PATH"), networkInterfaces: make(map[string]bool)}
	if s.procRoot == "" {
		s.procRoot = "/proc"
	}
	if s.osReleasePath == "" {
		s.osReleasePath = "/etc/os-release"
	}
	if raw := get("HOST_METRICS_DISK_PATHS"); raw != "" {
		s.diskPathsConfigured = true
		s.diskConfigInvalid = json.Unmarshal([]byte(raw), &s.diskPaths) != nil || len(s.diskPaths) == 0
		for key, path := range s.diskPaths {
			if !filepath.IsAbs(key) || !filepath.IsAbs(path) {
				s.diskConfigInvalid = true
			}
		}
	}
	for _, dev := range strings.Split(get("HOST_METRICS_NETWORK_INTERFACES"), ",") {
		if dev = strings.TrimSpace(dev); dev != "" {
			s.networkInterfaces[dev] = true
		}
	}
	return s
}
func (s *HostMetricsService) GetMetrics(ctx context.Context) *model.HostMetrics {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.cached != nil && time.Since(s.cachedAt) < s.cacheTTL {
		return s.cached
	}
	s.cached = s.collect(ctx)
	s.cachedAt = time.Now()
	return s.cached
}
func (s *HostMetricsService) collect(ctx context.Context) *model.HostMetrics {
	v := &model.HostMetrics{CollectionScope: "runtime", Availability: map[string]string{}, CollectedAt: time.Now()}
	if s.hostProc && s.hostnamePath != "" && s.osReleasePath != "/etc/os-release" && s.diskPathsConfigured {
		v.CollectionScope = "host"
	}
	s.collectSystem(v)
	s.collectCPU(v)
	s.collectMemory(v)
	s.collectDisks(ctx, v)
	s.collectNetwork(v)
	s.collectContainers(ctx, v)
	v.CollectedAt = time.Now()
	return v
}
func readMetricFile(path string) string {
	b, _ := os.ReadFile(path)
	return strings.TrimSpace(string(b))
}
func (s *HostMetricsService) collectSystem(v *model.HostMetrics) {
	if s.hostnamePath != "" {
		v.Hostname = readMetricFile(s.hostnamePath)
	} else {
		v.Hostname, _ = os.Hostname()
	}
	v.KernelVersion = readMetricFile(filepath.Join(s.procRoot, "sys/kernel/osrelease"))
	for _, line := range strings.Split(readMetricFile(s.osReleasePath), "\n") {
		if value, ok := strings.CutPrefix(line, "PRETTY_NAME="); ok {
			v.OS = strings.Trim(value, "\"'")
			break
		}
	}
	if fields := strings.Fields(readMetricFile(filepath.Join(s.procRoot, "uptime"))); len(fields) > 0 {
		n, _ := strconv.ParseFloat(fields[0], 64)
		v.UptimeSeconds = int64(n)
	}
}

type cpuSample struct{ total, idle uint64 }

func readCPUStat(text string) (*cpuSample, int) {
	lines := strings.Split(text, "\n")
	fields := strings.Fields(lines[0])
	if len(fields) < 5 || fields[0] != "cpu" {
		return nil, 0
	}
	sample := &cpuSample{}
	for i := 1; i < len(fields) && i <= 8; i++ {
		n, err := strconv.ParseUint(fields[i], 10, 64)
		if err != nil {
			return nil, 0
		}
		sample.total += n
		if i == 4 || i == 5 {
			sample.idle += n
		}
	}
	cores := 0
	for _, line := range lines[1:] {
		if len(line) > 3 && strings.HasPrefix(line, "cpu") && line[3] >= '0' && line[3] <= '9' {
			cores++
		}
	}
	return sample, cores
}
func (s *HostMetricsService) collectCPU(v *model.HostMetrics) {
	v.Availability["cpu"] = "unavailable"
	v.Availability["load"] = "unavailable"
	path := filepath.Join(s.procRoot, "stat")
	first, cores := readCPUStat(readMetricFile(path))
	v.CPUCores = cores
	if first != nil {
		time.Sleep(200 * time.Millisecond)
		second, _ := readCPUStat(readMetricFile(path))
		if second != nil && second.total > first.total && second.idle >= first.idle {
			total, idle := second.total-first.total, second.idle-first.idle
			if idle <= total {
				v.CPUPercent = float64(total-idle) / float64(total) * 100
				v.Availability["cpu"] = "available"
			}
		}
	}
	fields := strings.Fields(readMetricFile(filepath.Join(s.procRoot, "loadavg")))
	if len(fields) < 3 {
		return
	}
	a, e1 := strconv.ParseFloat(fields[0], 64)
	b, e2 := strconv.ParseFloat(fields[1], 64)
	c, e3 := strconv.ParseFloat(fields[2], 64)
	if e1 == nil && e2 == nil && e3 == nil {
		v.LoadAvg1, v.LoadAvg5, v.LoadAvg15 = a, b, c
		v.Availability["load"] = "available"
	}
}
func parseMeminfo(text string) map[string]uint64 {
	m := map[string]uint64{}
	for _, line := range strings.Split(text, "\n") {
		k, val, ok := strings.Cut(line, ":")
		if !ok {
			continue
		}
		fields := strings.Fields(val)
		if len(fields) > 0 {
			if n, e := strconv.ParseUint(fields[0], 10, 64); e == nil {
				m[k] = n
			}
		}
	}
	return m
}
func (s *HostMetricsService) collectMemory(v *model.HostMetrics) {
	v.Availability["memory"] = "unavailable"
	v.Availability["swap"] = "unavailable"
	m := parseMeminfo(readMetricFile(filepath.Join(s.procRoot, "meminfo")))
	total := m["MemTotal"]
	if total == 0 {
		return
	}
	v.MemTotal = total * 1024
	v.MemFree = m["MemFree"] * 1024
	v.MemCached = (m["Cached"] + m["Buffers"]) * 1024
	available, ok := m["MemAvailable"]
	if !ok {
		available = m["MemFree"] + m["Cached"] + m["Buffers"]
	}
	if available > total {
		return
	}
	v.MemUsed = (total - available) * 1024
	v.Availability["memory"] = "available"
	swap, hasTotal := m["SwapTotal"]
	free, hasFree := m["SwapFree"]
	if !hasTotal || !hasFree || free > swap {
		return
	}
	v.SwapTotal = swap * 1024
	v.SwapUsed = (swap - free) * 1024
	if swap > 0 {
		v.Availability["swap"] = "available"
	} else {
		v.Availability["swap"] = "disabled"
	}
}
func runCmd(ctx context.Context, cmd string, args ...string) ([]byte, error) {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	return exec.CommandContext(ctx, cmd, args...).Output()
}
func parseDFOutput(text string) []model.DiskStat {
	var rows []model.DiskStat
	for _, line := range strings.Split(text, "\n") {
		f := strings.Fields(line)
		if len(f) < 6 {
			continue
		}
		switch f[0] {
		case "tmpfs", "devtmpfs", "udev", "shm":
			continue
		}
		mount := strings.Join(f[5:], " ")
		if !strings.HasPrefix(mount, "/") || strings.HasPrefix(mount, "/dev/") || strings.HasPrefix(mount, "/sys/") || strings.HasPrefix(mount, "/proc/") {
			continue
		}
		total, e1 := strconv.ParseUint(f[1], 10, 64)
		used, e2 := strconv.ParseUint(f[2], 10, 64)
		free, e3 := strconv.ParseUint(f[3], 10, 64)
		if e1 != nil || e2 != nil || e3 != nil || total == 0 || used > total || free > total {
			continue
		}
		rows = append(rows, model.DiskStat{Mountpoint: mount, Total: total * 1024, Used: used * 1024, Free: free * 1024, UsedPct: float64(used) / float64(total) * 100})
	}
	return rows
}
func (s *HostMetricsService) collectDisks(ctx context.Context, v *model.HostMetrics) {
	v.Availability["disks"] = "unavailable"
	if !s.diskPathsConfigured {
		if out, e := runCmd(ctx, "df", "-Pk"); e == nil {
			v.Disks = parseDFOutput(string(out))
			if len(v.Disks) > 0 {
				v.Availability["disks"] = "available"
			}
		}
		return
	}
	if s.diskConfigInvalid {
		return
	}
	var keys []string
	for k := range s.diskPaths {
		keys = append(keys, k)
	}
	sort.Strings(keys)
	for _, k := range keys {
		u, e := disk.UsageWithContext(ctx, s.diskPaths[k])
		if e != nil || u == nil || u.Total == 0 {
			continue
		}
		v.Disks = append(v.Disks, model.DiskStat{Mountpoint: k, Total: u.Total, Used: u.Used, Free: u.Free, UsedPct: float64(u.Used) / float64(u.Total) * 100})
	}
	if len(v.Disks) > 0 {
		v.Availability["disks"] = "available"
		if len(v.Disks) != len(keys) {
			v.Availability["disks"] = "partial"
		}
	}
}
func (s *HostMetricsService) collectNetwork(v *model.HostMetrics) {
	v.Availability["network"] = "unavailable"
	path := "net/dev"
	if s.hostProc {
		path = "1/net/dev"
	}
	b, e := os.ReadFile(filepath.Join(s.procRoot, path))
	if e != nil {
		return
	}
	var in, out uint64
	found := false
	for _, line := range strings.Split(string(b), "\n") {
		name, rest, ok := strings.Cut(line, ":")
		name = strings.TrimSpace(name)
		if !ok || name == "lo" || (len(s.networkInterfaces) > 0 && !s.networkInterfaces[name]) {
			continue
		}
		f := strings.Fields(rest)
		if len(f) < 9 {
			continue
		}
		x, e1 := strconv.ParseUint(f[0], 10, 64)
		y, e2 := strconv.ParseUint(f[8], 10, 64)
		if e1 != nil || e2 != nil {
			continue
		}
		in += x
		out += y
		found = true
	}
	if !found {
		return
	}
	now := time.Now()
	v.Availability["network"] = "warming_up"
	if !s.lastNetTime.IsZero() {
		seconds := now.Sub(s.lastNetTime).Seconds()
		if seconds > 0 && in >= s.lastNetIn && out >= s.lastNetOut {
			v.NetworkIn = uint64(float64(in-s.lastNetIn) / seconds)
			v.NetworkOut = uint64(float64(out-s.lastNetOut) / seconds)
			v.Availability["network"] = "available"
		}
	}
	s.lastNetIn, s.lastNetOut, s.lastNetTime = in, out, now
}
func parseSIBytesValue(raw string) (uint64, bool) {
	text := strings.TrimSpace(raw)
	scale := float64(1)
	for _, unit := range []struct {
		suffix string
		factor float64
	}{{"TiB", 1 << 40}, {"GiB", 1 << 30}, {"MiB", 1 << 20}, {"KiB", 1 << 10}, {"TB", 1e12}, {"GB", 1e9}, {"MB", 1e6}, {"kB", 1e3}, {"B", 1}} {
		if prefix, ok := strings.CutSuffix(text, unit.suffix); ok {
			text = strings.TrimSpace(prefix)
			scale = unit.factor
			break
		}
	}
	value, err := strconv.ParseFloat(text, 64)
	n := value * scale
	if err != nil || math.IsNaN(n) || n < 0 || n >= math.Exp2(64) {
		return 0, false
	}
	return uint64(n), true
}
func parseDockerMemValue(raw string) (uint64, uint64, bool) {
	parts := strings.Split(raw, "/")
	if len(parts) != 2 {
		return 0, 0, false
	}
	used, okUsed := parseSIBytesValue(strings.TrimSpace(parts[0]))
	limit, okLimit := parseSIBytesValue(strings.TrimSpace(parts[1]))
	return used, limit, okUsed && okLimit
}
func parseDockerStats(raw string) []model.ContainerStat {
	var stats []model.ContainerStat
	rows := bufio.NewScanner(strings.NewReader(raw))
	for rows.Scan() {
		var x struct{ Name, CPUPerc, MemUsage string }
		if json.Unmarshal(rows.Bytes(), &x) != nil || x.Name == "" {
			continue
		}
		cpu, err := strconv.ParseFloat(strings.TrimSuffix(x.CPUPerc, "%"), 64)
		if err != nil || cpu < 0 || math.IsInf(cpu, 0) || math.IsNaN(cpu) {
			continue
		}
		used, limit, ok := parseDockerMemValue(x.MemUsage)
		if !ok {
			continue
		}
		stats = append(stats, model.ContainerStat{Name: x.Name, CPUPercent: cpu, MemUsed: used, MemLimit: limit, StatsAvailable: true})
	}
	return stats
}
func (s *HostMetricsService) collectContainers(ctx context.Context, v *model.HostMetrics) {
	v.Availability["containers"] = "cli_missing"
	if _, e := exec.LookPath("docker"); e != nil {
		return
	}
	ps, e := runCmd(ctx, "docker", "ps", "--format", "{{json .}}")
	if e != nil {
		v.Availability["containers"] = "daemon_unreachable"
		return
	}
	v.Availability["containers"] = "available"
	scanner := bufio.NewScanner(strings.NewReader(string(ps)))
	for scanner.Scan() {
		var x struct{ Names, Image, Status string }
		if json.Unmarshal(scanner.Bytes(), &x) != nil || x.Names == "" {
			continue
		}
		v.Containers = append(v.Containers, model.ContainerStat{Name: x.Names, Image: x.Image, Status: x.Status})
	}
	if len(v.Containers) == 0 {
		return
	}
	out, e := runCmd(ctx, "docker", "stats", "--no-stream", "--format", "{{json .}}")
	if e != nil {
		v.Availability["containers"] = "stats_failed"
		return
	}
	stats := parseDockerStats(string(out))
	if len(stats) == 0 {
		v.Availability["containers"] = "stats_failed"
		return
	}
	indices := make(map[string]int, len(v.Containers))
	for i, c := range v.Containers {
		indices[c.Name] = i
	}
	for _, st := range stats {
		if i, ok := indices[st.Name]; ok {
			v.Containers[i].CPUPercent = st.CPUPercent
			v.Containers[i].MemUsed = st.MemUsed
			v.Containers[i].MemLimit = st.MemLimit
			v.Containers[i].StatsAvailable = true
		} else {
			indices[st.Name] = len(v.Containers)
			v.Containers = append(v.Containers, st)
		}
	}
	for _, row := range v.Containers {
		if !row.StatsAvailable {
			v.Availability["containers"] = "partial"
			break
		}
	}
}
