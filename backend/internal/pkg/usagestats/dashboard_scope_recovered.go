package usagestats

type DashboardAdminScopeOption struct {
	ID       int64  `json:"id"`
	Username string `json:"username"`
	Email    string `json:"email"`
	Name     string `json:"name"`
}
type DashboardScopeOption struct {
	ID   int64  `json:"id"`
	Name string `json:"name"`
}
type DashboardScopeOptions struct {
	Admins   []DashboardAdminScopeOption `json:"admins"`
	Vendors  []DashboardScopeOption      `json:"vendors"`
	Accounts []DashboardScopeOption      `json:"accounts"`
}
