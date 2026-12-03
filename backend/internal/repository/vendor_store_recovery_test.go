package repository

import (
	"context"
	"crypto/rand"
	"database/sql"
	"errors"
	"os"
	"strings"
	"testing"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

func TestRecoveredVendorEmailConflict(t *testing.T) {
	for _, tc := range []struct {
		err  error
		want bool
	}{
		{nil, false}, {errors.New("other"), false},
		{&pq.Error{Code: "23505", Constraint: "vendors_canonical_email_unique"}, true},
		{&pq.Error{Code: "23505", Constraint: "other_index"}, false},
		{&pq.Error{Code: "23503", Constraint: "vendors_canonical_email_unique"}, false},
	} {
		if got := isVendorEmailUniqueViolation(tc.err); got != tc.want {
			t.Fatalf("got %v, want %v", got, tc.want)
		}
	}
}

func TestRecoveredVendorStore(t *testing.T) {
	dsn := os.Getenv("SUB2API_RECOVERY_TEST_DSN")
	if dsn == "" {
		t.Skip("set SUB2API_RECOVERY_TEST_DSN for a disposable PostgreSQL database")
	}
	ctx := context.Background()
	db, err := sql.Open("postgres", dsn)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	var database string
	if err := db.QueryRowContext(ctx, "SELECT current_database()").Scan(&database); err != nil || database != "sub2api_recovery_vendor_test" {
		t.Fatal("dedicated recovery test database required", err)
	}
	r := &vendorRepository{db: db}
	name := "qa-" + strings.ToLower(rand.Text())
	email := name + "@example.test"
	v := &model.Vendor{Username: name, Email: email, Status: "active", PasswordHash: "isolated-test-value"}
	defer db.ExecContext(ctx, "DELETE FROM vendors WHERE username IN ($1, $2)", name, name+"-other")
	if err := r.Create(ctx, v); err != nil {
		t.Fatal(err)
	}
	if v.ID <= 0 || v.CreatedAt.IsZero() || v.UpdatedAt.IsZero() {
		t.Fatal("missing generated fields")
	}
	found, err := r.GetByEmail(ctx, "  "+strings.ToUpper(email)+" ")
	if err != nil || found == nil || found.ID != v.ID {
		t.Fatal("email lookup", err)
	}
	missing, err := r.GetByID(ctx, -1)
	if err != nil || missing != nil {
		t.Fatal("missing vendor", err)
	}
	duplicate := &model.Vendor{Username: name + "-other", Email: strings.ToUpper(email), Status: "active", PasswordHash: "isolated-test-value"}
	if err := r.Create(ctx, duplicate); !errors.Is(err, service.ErrVendorEmailExists) {
		t.Fatalf("duplicate lookup error %v", err)
	}
	v.Status = "suspended"
	if err := r.Update(ctx, v); err != nil {
		t.Fatal(err)
	}
	found, err = r.GetByID(ctx, v.ID)
	if err != nil || found == nil || found.Status != "suspended" {
		t.Fatal("updated vendor", err)
	}
	proxies, err := r.GetVendorProxies(ctx, v.ID)
	if err != nil || len(proxies) != 0 {
		t.Fatal("empty proxies", err)
	}
	accounts, err := r.GetVendorAccountIDs(ctx, v.ID)
	if err != nil || len(accounts) != 0 {
		t.Fatal("empty accounts", err)
	}
	summaries, err := r.GetVendorAccountSummaries(ctx, v.ID)
	if err != nil || summaries == nil || len(summaries) != 0 {
		t.Fatal("empty summaries", err)
	}
	vendors, err := r.List(ctx)
	if err != nil {
		t.Fatal(err)
	}
	for _, listed := range vendors {
		if listed.ID == v.ID {
			if listed.Status != v.Status || listed.Usage7d != 0 || listed.AccountCount != 0 || listed.Usage != nil {
				t.Fatalf("unexpected vendor projection for id %d", v.ID)
			}
			if err := r.Delete(ctx, v.ID); err != nil {
				t.Fatal(err)
			}
			if err := r.Delete(ctx, v.ID); err != nil {
				t.Fatal("idempotent delete", err)
			}
			if gone, err := r.GetByID(ctx, v.ID); err != nil || gone != nil {
				t.Fatal("deleted vendor remains", err)
			}
			return
		}
	}
	t.Fatalf("vendor id %d absent from list", v.ID)
}
