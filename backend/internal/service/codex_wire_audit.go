package service

import (
	"context"
	"fmt"
	"slices"
	"strconv"
	"strings"
	"time"

	appErrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
)

var codexEventFamilies = []string{
	"setting_invalid", "constraint_violation", "awaiting_machine_identity",
	"watermark_domain_lag", "raw_body_mismatch", "shape_rejected_upstream",
	"watermark_followed", "persona_egress_changed", "class_bundle_changed", "persona_catalog_changed",
}

type CodexWireEvent struct {
	ID        int64          `json:"id"`
	Family    string         `json:"family"`
	AccountID *int64         `json:"account_id"`
	MachineID *int64         `json:"machine_id"`
	Reason    string         `json:"reason"`
	Detail    map[string]any `json:"detail,omitempty"`
	CreatedAt time.Time      `json:"created_at"`
}
type CodexWireEventPage struct {
	Events      []CodexWireEvent `json:"events"`
	Total       int64            `json:"total"`
	Page        int              `json:"page"`
	PageSize    int              `json:"page_size"`
	Families    []string         `json:"families"`
	MaxPageSize int              `json:"max_page_size"`
}

type CodexBundleSummary struct {
	InputsDigest         string   `json:"inputs_digest"`
	Generator            string   `json:"generator"`
	ShapeClassCount      int      `json:"shape_class_count"`
	CtxClassCount        int      `json:"ctx_class_count"`
	ShapePackCount       int      `json:"shape_pack_count"`
	CtxPackCount         int      `json:"ctx_pack_count"`
	AssetCount           int      `json:"asset_count"`
	AssetBytes           int64    `json:"asset_bytes"`
	BuiltVersions        []string `json:"built_versions"`
	PackDigestShorts     []string `json:"pack_digest_shorts"`
	BuiltVersionsAdded   []string `json:"built_versions_added"`
	BuiltVersionsDropped []string `json:"built_versions_dropped"`
}

type CodexBundleRecord struct {
	ID                 int64              `json:"id"`
	ContentDigest      string             `json:"content_digest"`
	ContentDigestShort string             `json:"content_digest_short"`
	InputsDigest       string             `json:"inputs_digest"`
	InputsDigestShort  string             `json:"inputs_digest_short"`
	Generator          string             `json:"generator"`
	UploadedBy         *int64             `json:"uploaded_by"`
	UploadedAt         time.Time          `json:"uploaded_at"`
	SizeBytes          int64              `json:"size_bytes"`
	Summary            CodexBundleSummary `json:"summary"`
	Active             bool               `json:"active"`
}

type CodexBundleHistory struct {
	Bundles                []CodexBundleRecord `json:"bundles"`
	ClassTablesSource      string              `json:"class_tables_source"`
	ClassBundleUnreachable bool                `json:"class_bundle_unreachable"`
	BaselineContentDigest  string              `json:"baseline_content_digest"`
	BaselineInputsDigest   string              `json:"baseline_inputs_digest"`
	MaxBytes               int                 `json:"max_bytes"`
}

type codexAuditReader interface {
	ListCodexWireEvents(context.Context, string, int, int) ([]CodexWireEvent, int64, error)
	ListCodexClassBundles(context.Context) ([]CodexBundleRecord, error)
}

func (s *OpsService) ListCodexWireEvents(ctx context.Context, family string, page, size int) (*CodexWireEventPage, error) {
	family = strings.TrimSpace(family)
	if family != "" && !slices.Contains(codexEventFamilies, family) {
		return nil, appErrors.BadRequest("CODEX_WIRE_EVENT_UNKNOWN_FAMILY", fmt.Sprintf("unknown codex-wire event family %q; valid: %s", family, strings.Join(codexEventFamilies, ", ")))
	}
	if page < 1 {
		page = 1
	}
	if size < 1 {
		size = 50
	}
	size = min(size, 200)
	repo, ok := s.settingRepo.(codexAuditReader)
	if !ok {
		return nil, fmt.Errorf("Codex event storage is unavailable")
	}
	events, total, err := repo.ListCodexWireEvents(ctx, family, page, size)
	if err != nil {
		return nil, err
	}
	return &CodexWireEventPage{Events: events, Total: total, Page: page, PageSize: size, Families: slices.Clone(codexEventFamilies), MaxPageSize: 200}, nil
}

func (s *OpsService) ListCodexClassBundles(ctx context.Context) (*CodexBundleHistory, error) {
	repo, ok := s.settingRepo.(codexAuditReader)
	if !ok {
		return nil, fmt.Errorf("Codex bundle history is unavailable")
	}
	records, err := repo.ListCodexClassBundles(ctx)
	if err != nil {
		return nil, err
	}
	// These digests identify the reference release's baseline in the historical inventory.
	history := &CodexBundleHistory{Bundles: records, ClassTablesSource: "baseline", MaxBytes: 32 << 20,
		BaselineContentDigest: "08996e0d4dc35662bcec6ec377a773329c6d0b9f1b5a3083422f040ed6a7a0a3",
		BaselineInputsDigest:  "5487d2791d542acd4f870ec72ac5a84395730a5b71bade6e2863a130fd44d2a1"}
	// The recovered server can read upload history. It has no runtime loader for custom bundles.
	values, err := s.settingRepo.GetMultiple(ctx, []string{"codex_wire_class_bundle_active_id"})
	if err != nil {
		history.ClassBundleUnreachable = true
	} else {
		id, _ := strconv.ParseInt(strings.TrimSpace(values["codex_wire_class_bundle_active_id"]), 10, 64)
		history.ClassBundleUnreachable = id > 0
	}
	return history, nil
}

func (s *OpsService) DeleteCodexWireVersionFirstSeen(ctx context.Context, raw string) error {
	version := NormalizeCodexClientVersion(raw)
	if version == "" {
		return appErrors.BadRequest("CODEX_WIRE_INVALID_VERSION", fmt.Sprintf("not a valid codex version: %q", strings.TrimSpace(raw)))
	}
	return s.settingRepo.Delete(ctx, "codex_wire_version_first_seen:"+version)
}
