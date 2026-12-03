// Field layouts and tags reconstructed from the deployed amd64 Go type metadata.
package admin

type createAccountVendorRequest struct {
	Username string `json:"username"`
	Email    string `json:"email"`
}

type setAccountVendorRequest struct {
	VendorID int64 `json:"vendor_id" binding:"required,gt=0"`
}
