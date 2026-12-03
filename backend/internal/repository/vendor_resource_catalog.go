package repository

import (
	"context"
	"github.com/Wei-Shaw/sub2api/internal/model"
)

func (r *vendorRepository) GetVendorGrantedResources(ctx context.Context, vendorID int64) (*model.VendorGrantedResources, error) {
	var result model.VendorGrantedResources
	queries := []struct {
		kind  string
		query string
		dest  *[]*model.VendorResourceOption
	}{
		{"group", `SELECT g.id, g.name, g.platform, g.status, (vgo.group_id IS NOT NULL), (vgo.group_id IS NULL)
 FROM groups g
 LEFT JOIN vendor_group_ownership vgo ON vgo.vendor_id=$1 AND vgo.group_id=g.id WHERE g.deleted_at IS NULL
 ORDER BY g.name,g.id`, &result.Groups},
		{"proxy", `SELECT p.id, p.name, '', p.status, (vpo.proxy_id IS NOT NULL), (vpo.proxy_id IS NULL)
 FROM proxies p
 LEFT JOIN vendor_proxy_ownership vpo ON vpo.vendor_id=$1 AND vpo.proxy_id=p.id WHERE p.deleted_at IS NULL
 ORDER BY p.name,p.id`, &result.Proxies},
		{"policy_template", `SELECT pt.id, pt.name, '', '', (vpto.policy_template_id IS NOT NULL), (vpto.policy_template_id IS NULL)
 FROM policy_templates pt
 LEFT JOIN vendor_policy_template_ownership vpto ON vpto.vendor_id=$1 AND vpto.policy_template_id=pt.id
 ORDER BY pt.name,pt.id`, &result.PolicyTemplates},
		{"cc_template", `SELECT cct.id, cct.name, '', '', (vcto.cc_template_id IS NOT NULL), (vcto.cc_template_id IS NULL)
 FROM cc_disguise_templates cct
 LEFT JOIN vendor_cc_template_ownership vcto ON vcto.vendor_id=$1 AND vcto.cc_template_id=cct.id
 ORDER BY cct.name,cct.id`, &result.CCTemplates},
	}
	for _, item := range queries {
		values, err := r.vendorResourceOptions(ctx, vendorID, item.kind, item.query)
		if err != nil {
			return nil, err
		}
		*item.dest = values
	}
	return &result, nil
}
func (r *vendorRepository) vendorResourceOptions(ctx context.Context, vendorID int64, kind, query string) ([]*model.VendorResourceOption, error) {
	rows, err := r.db.QueryContext(ctx, query, vendorID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	options := make([]*model.VendorResourceOption, 0)
	for rows.Next() {
		option := &model.VendorResourceOption{Kind: kind}
		if err := rows.Scan(&option.ID, &option.Name, &option.Platform, &option.Status, &option.Owned, &option.ReadOnly); err != nil {
			return nil, err
		}
		options = append(options, option)
	}
	return options, rows.Err()
}
