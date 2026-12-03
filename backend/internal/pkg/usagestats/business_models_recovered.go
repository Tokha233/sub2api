// Field layouts and tags reconstructed from the deployed amd64 Go type metadata.
package usagestats

type AccountScope struct {
	AdminID   int64 `json:"admin_id"`
	VendorID  int64 `json:"vendor_id"`
	AccountID int64 `json:"account_id"`
}

func (scope AccountScope) HasFilter() bool {
	return scope.AdminID > 0 || scope.VendorID > 0 || scope.AccountID > 0
}
