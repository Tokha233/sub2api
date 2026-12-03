package repository

import (
	"context"

	"github.com/Wei-Shaw/sub2api/ent"
	"github.com/Wei-Shaw/sub2api/ent/tlsfingerprintprofile"
	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
)

type tlsFingerprintProfileRepository struct {
	client *ent.Client
}

// NewTLSFingerprintProfileRepository 创建 TLS 指纹模板仓库
func NewTLSFingerprintProfileRepository(client *ent.Client) service.TLSFingerprintProfileRepository {
	return &tlsFingerprintProfileRepository{client: client}
}

// List 获取所有模板
func (r *tlsFingerprintProfileRepository) List(ctx context.Context) ([]*model.TLSFingerprintProfile, error) {
	profiles, err := r.client.TLSFingerprintProfile.Query().
		Order(ent.Asc(tlsfingerprintprofile.FieldName)).
		All(ctx)
	if err != nil {
		return nil, err
	}

	result := make([]*model.TLSFingerprintProfile, len(profiles))
	for i, p := range profiles {
		result[i] = r.toModel(p)
	}
	return result, nil
}

// GetByID 根据 ID 获取模板
func (r *tlsFingerprintProfileRepository) GetByID(ctx context.Context, id int64) (*model.TLSFingerprintProfile, error) {
	p, err := r.client.TLSFingerprintProfile.Get(ctx, id)
	if err != nil {
		if ent.IsNotFound(err) {
			return nil, nil
		}
		return nil, err
	}
	return r.toModel(p), nil
}

// Create 创建模板
func (r *tlsFingerprintProfileRepository) Create(ctx context.Context, p *model.TLSFingerprintProfile) (*model.TLSFingerprintProfile, error) {
	builder := r.client.TLSFingerprintProfile.Create().
		SetName(p.Name).
		SetEnableGrease(p.EnableGREASE).
		SetIsBuiltin(p.IsBuiltin).
		SetIsDefault(p.IsDefault).
		SetJa3(p.JA3)

	r.applyOptionalFields(p, builder)
	created, err := builder.Save(ctx)
	if err != nil {
		return nil, err
	}
	return r.toModel(created), nil
}

// Update 更新模板
func (r *tlsFingerprintProfileRepository) Update(ctx context.Context, p *model.TLSFingerprintProfile) (*model.TLSFingerprintProfile, error) {
	builder := r.client.TLSFingerprintProfile.UpdateOneID(p.ID).
		SetName(p.Name).
		SetEnableGrease(p.EnableGREASE).
		SetJa3(p.JA3)

	if p.Description != nil {
		builder.SetDescription(*p.Description)
	} else {
		builder.ClearDescription()
	}

	if len(p.CipherSuites) > 0 {
		builder.SetCipherSuites(p.CipherSuites)
	} else {
		builder.ClearCipherSuites()
	}
	if len(p.Curves) > 0 {
		builder.SetCurves(p.Curves)
	} else {
		builder.ClearCurves()
	}
	if len(p.PointFormats) > 0 {
		builder.SetPointFormats(p.PointFormats)
	} else {
		builder.ClearPointFormats()
	}
	if len(p.SignatureAlgorithms) > 0 {
		builder.SetSignatureAlgorithms(p.SignatureAlgorithms)
	} else {
		builder.ClearSignatureAlgorithms()
	}
	if len(p.ALPNProtocols) > 0 {
		builder.SetAlpnProtocols(p.ALPNProtocols)
	} else {
		builder.ClearAlpnProtocols()
	}
	if len(p.SupportedVersions) > 0 {
		builder.SetSupportedVersions(p.SupportedVersions)
	} else {
		builder.ClearSupportedVersions()
	}
	if len(p.KeyShareGroups) > 0 {
		builder.SetKeyShareGroups(p.KeyShareGroups)
	} else {
		builder.ClearKeyShareGroups()
	}
	if len(p.PSKModes) > 0 {
		builder.SetPskModes(p.PSKModes)
	} else {
		builder.ClearPskModes()
	}
	if len(p.Extensions) > 0 {
		builder.SetExtensions(p.Extensions)
	} else {
		builder.ClearExtensions()
	}

	updated, err := builder.Save(ctx)
	if err != nil {
		return nil, err
	}
	return r.toModel(updated), nil
}

// Clone 复制模板，返回新模板；源模板不存在时返回 (nil, nil)
func (r *tlsFingerprintProfileRepository) Clone(ctx context.Context, id int64, name string) (*model.TLSFingerprintProfile, error) {
	src, err := r.client.TLSFingerprintProfile.Get(ctx, id)
	if err != nil {
		if ent.IsNotFound(err) {
			return nil, nil
		}
		return nil, err
	}

	builder := r.client.TLSFingerprintProfile.Create().
		SetName(name).
		SetEnableGrease(src.EnableGrease).
		SetIsBuiltin(false).
		SetIsDefault(false).
		SetJa3(src.Ja3)

	if src.Description != nil {
		builder.SetDescription(*src.Description)
	}
	if len(src.CipherSuites) > 0 {
		builder.SetCipherSuites(src.CipherSuites)
	}
	if len(src.Curves) > 0 {
		builder.SetCurves(src.Curves)
	}
	if len(src.PointFormats) > 0 {
		builder.SetPointFormats(src.PointFormats)
	}
	if len(src.SignatureAlgorithms) > 0 {
		builder.SetSignatureAlgorithms(src.SignatureAlgorithms)
	}
	if len(src.AlpnProtocols) > 0 {
		builder.SetAlpnProtocols(src.AlpnProtocols)
	}
	if len(src.SupportedVersions) > 0 {
		builder.SetSupportedVersions(src.SupportedVersions)
	}
	if len(src.KeyShareGroups) > 0 {
		builder.SetKeyShareGroups(src.KeyShareGroups)
	}
	if len(src.PskModes) > 0 {
		builder.SetPskModes(src.PskModes)
	}
	if len(src.Extensions) > 0 {
		builder.SetExtensions(src.Extensions)
	}

	created, err := builder.Save(ctx)
	if err != nil {
		return nil, err
	}
	return r.toModel(created), nil
}

// SetDefault 将指定模板设为默认模板（全局最多一个）；不存在时返回 (nil, nil)
func (r *tlsFingerprintProfileRepository) SetDefault(ctx context.Context, id int64) (*model.TLSFingerprintProfile, error) {
	tx, err := r.client.Tx(ctx)
	if err != nil {
		return nil, err
	}
	defer func() { _ = tx.Rollback() }()

	if err := r.clearDefaultInTx(ctx, tx); err != nil {
		return nil, err
	}

	updated, err := tx.TLSFingerprintProfile.UpdateOneID(id).
		SetIsDefault(true).
		Save(ctx)
	if err != nil {
		if ent.IsNotFound(err) {
			return nil, nil
		}
		return nil, err
	}

	if err := tx.Commit(); err != nil {
		return nil, err
	}
	return r.toModel(updated), nil
}

// ClearDefault 清除当前默认标记
func (r *tlsFingerprintProfileRepository) ClearDefault(ctx context.Context) error {
	tx, err := r.client.Tx(ctx)
	if err != nil {
		return err
	}
	defer func() { _ = tx.Rollback() }()
	if err := r.clearDefaultInTx(ctx, tx); err != nil {
		return err
	}
	return tx.Commit()
}

func (r *tlsFingerprintProfileRepository) clearDefaultInTx(ctx context.Context, tx *ent.Tx) error {
	_, err := tx.TLSFingerprintProfile.Update().
		Where(tlsfingerprintprofile.IsDefault(true)).
		SetIsDefault(false).
		Save(ctx)
	return err
}

// CountReferences 统计引用该模板的账号数
func (r *tlsFingerprintProfileRepository) CountReferences(ctx context.Context, id int64) (int, error) {
	rows, err := r.client.QueryContext(ctx, `
		SELECT COUNT(*) FROM accounts
		WHERE extra ? 'tls_fingerprint_profile_id'
		  AND (extra->>'tls_fingerprint_profile_id') ~ '^[0-9]+$'
		  AND (extra->>'tls_fingerprint_profile_id')::bigint = $1`, id)
	if err != nil {
		return 0, err
	}
	defer rows.Close()

	count := 0
	if rows.Next() {
		if err := rows.Scan(&count); err != nil {
			return 0, err
		}
	}
	return count, rows.Err()
}

// ReferenceCounts 统计所有模板的引用数（模板 ID → 账号数）
func (r *tlsFingerprintProfileRepository) ReferenceCounts(ctx context.Context) (map[int64]int, error) {
	rows, err := r.client.QueryContext(ctx, `
		SELECT (extra->>'tls_fingerprint_profile_id')::bigint AS profile_id, COUNT(*)
		FROM accounts
		WHERE extra ? 'tls_fingerprint_profile_id'
		  AND (extra->>'tls_fingerprint_profile_id') ~ '^[0-9]+$'
		GROUP BY profile_id`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	counts := make(map[int64]int)
	for rows.Next() {
		var id int64
		var count int
		if err := rows.Scan(&id, &count); err != nil {
			return nil, err
		}
		counts[id] = count
	}
	return counts, rows.Err()
}

// Delete 删除模板
func (r *tlsFingerprintProfileRepository) Delete(ctx context.Context, id int64) error {
	return r.client.TLSFingerprintProfile.DeleteOneID(id).Exec(ctx)
}

func (r *tlsFingerprintProfileRepository) applyOptionalFields(p *model.TLSFingerprintProfile, builder *ent.TLSFingerprintProfileCreate) {
	if p.Description != nil {
		builder.SetDescription(*p.Description)
	}
	if len(p.CipherSuites) > 0 {
		builder.SetCipherSuites(p.CipherSuites)
	}
	if len(p.Curves) > 0 {
		builder.SetCurves(p.Curves)
	}
	if len(p.PointFormats) > 0 {
		builder.SetPointFormats(p.PointFormats)
	}
	if len(p.SignatureAlgorithms) > 0 {
		builder.SetSignatureAlgorithms(p.SignatureAlgorithms)
	}
	if len(p.ALPNProtocols) > 0 {
		builder.SetAlpnProtocols(p.ALPNProtocols)
	}
	if len(p.SupportedVersions) > 0 {
		builder.SetSupportedVersions(p.SupportedVersions)
	}
	if len(p.KeyShareGroups) > 0 {
		builder.SetKeyShareGroups(p.KeyShareGroups)
	}
	if len(p.PSKModes) > 0 {
		builder.SetPskModes(p.PSKModes)
	}
	if len(p.Extensions) > 0 {
		builder.SetExtensions(p.Extensions)
	}
}

// toModel 将 Ent 实体转换为服务模型
func (r *tlsFingerprintProfileRepository) toModel(e *ent.TLSFingerprintProfile) *model.TLSFingerprintProfile {
	p := &model.TLSFingerprintProfile{
		ID:                  e.ID,
		Name:                e.Name,
		Description:         e.Description,
		EnableGREASE:        e.EnableGrease,
		CipherSuites:        e.CipherSuites,
		Curves:              e.Curves,
		PointFormats:        e.PointFormats,
		SignatureAlgorithms: e.SignatureAlgorithms,
		ALPNProtocols:       e.AlpnProtocols,
		SupportedVersions:   e.SupportedVersions,
		KeyShareGroups:      e.KeyShareGroups,
		PSKModes:            e.PskModes,
		Extensions:          e.Extensions,
		IsBuiltin:           e.IsBuiltin,
		IsDefault:           e.IsDefault,
		JA3:                 e.Ja3,
		CreatedAt:           e.CreatedAt,
		UpdatedAt:           e.UpdatedAt,
	}

	// 确保切片不为 nil
	if p.CipherSuites == nil {
		p.CipherSuites = []uint16{}
	}
	if p.Curves == nil {
		p.Curves = []uint16{}
	}
	if p.PointFormats == nil {
		p.PointFormats = []uint16{}
	}
	if p.SignatureAlgorithms == nil {
		p.SignatureAlgorithms = []uint16{}
	}
	if p.ALPNProtocols == nil {
		p.ALPNProtocols = []string{}
	}
	if p.SupportedVersions == nil {
		p.SupportedVersions = []uint16{}
	}
	if p.KeyShareGroups == nil {
		p.KeyShareGroups = []uint16{}
	}
	if p.PSKModes == nil {
		p.PSKModes = []uint16{}
	}
	if p.Extensions == nil {
		p.Extensions = []uint16{}
	}

	return p
}
