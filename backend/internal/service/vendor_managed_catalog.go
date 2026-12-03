package service

import (
	"context"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

// The SQL projection selects public settings. Nested objects within an allowed
// field, such as model_mapping, still need credential redaction.
func RedactVendorNestedSettings(value any) {
	switch v := value.(type) {
	case map[string]any:
		for key, child := range v {
			normalized := strings.ToLower(strings.TrimSpace(key))
			if IsSensitiveCredentialKey(normalized) || normalized == "cleartextpassword" || normalized == "authorization" || normalized == "client_secret" {
				delete(v, key)
				continue
			}
			RedactVendorNestedSettings(child)
		}
	case []any:
		for _, child := range v {
			RedactVendorNestedSettings(child)
		}
	}
}

type VendorManagedCatalogRepository interface {
	GetVendorManagedAccount(context.Context, int64, int64) (*model.VendorManagedAccount, error)
	ListVendorManagedAccounts(context.Context, int64) ([]*model.VendorManagedAccount, error)
	ListVendorManagedProxies(context.Context, int64) ([]*model.VendorManagedProxy, error)
}

func (s *VendorService) GetVendorProxyIDs(ctx context.Context, id int64) ([]int64, error) {
	ids, err := s.repo.GetVendorProxies(ctx, id)
	if err == nil && ids == nil {
		ids = []int64{}
	}
	return ids, err
}
