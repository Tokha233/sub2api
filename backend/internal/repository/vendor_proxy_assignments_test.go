package repository

import (
	"context"
	"crypto/rand"
	"database/sql"
	"fmt"
	"os"
	"slices"
	"sync"
	"testing"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
)

func TestVendorProxyReplacementTransactions(t *testing.T) {
	dsn := os.Getenv("SUB2API_RECOVERY_TEST_DSN")
	if dsn == "" {
		t.Skip("set SUB2API_RECOVERY_TEST_DSN to the disposable vendor test database")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	db, err := sql.Open("postgres", dsn)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	var name string
	if err := db.QueryRowContext(ctx, "SELECT current_database()").Scan(&name); err != nil || name != "sub2api_recovery_vendor_test" {
		t.Fatal("dedicated vendor test database required", err)
	}
	repo := &vendorRepository{db: db}
	label := "proxy-transaction-" + rand.Text()
	vendor := model.Vendor{Username: label, Email: label + "@fixture.test", Status: "active"}
	if err := repo.Create(ctx, &vendor); err != nil {
		t.Fatal(err)
	}
	defer db.ExecContext(ctx, "DELETE FROM vendors WHERE id=$1", vendor.ID)
	defer db.ExecContext(ctx, "DELETE FROM vendor_proxy_bindings WHERE vendor_id=$1", vendor.ID)
	var ids []int64
	for i := 0; i < 4; i++ {
		var id int64
		if err := db.QueryRowContext(ctx, "INSERT INTO proxies(name,protocol,host,port) VALUES ($1,'http','127.0.0.1',8080) RETURNING id", fmt.Sprintf("%s-%d", label, i)).Scan(&id); err != nil {
			t.Fatal(err)
		}
		ids = append(ids, id)
		defer db.ExecContext(ctx, "DELETE FROM proxies WHERE id=$1", id)
	}
	left, right := []int64{ids[0], ids[1]}, []int64{ids[0], ids[2]}
	if err := repo.ReplaceVendorProxies(ctx, vendor.ID, left); err != nil {
		t.Fatal(err)
	}
	timestamp := func(t *testing.T) time.Time {
		t.Helper()
		var ts time.Time
		if err := db.QueryRowContext(ctx, "SELECT created_at FROM vendor_proxy_bindings WHERE vendor_id=$1 AND proxy_id=$2", vendor.ID, ids[0]).Scan(&ts); err != nil {
			t.Fatal(err)
		}
		return ts
	}
	original := timestamp(t)
	t.Run("concurrent complete sets", func(t *testing.T) {
		start := make(chan struct{})
		failures := make(chan error, 8)
		var wg sync.WaitGroup
		for i := 0; i < 8; i++ {
			desired := left
			if i%2 != 0 {
				desired = right
			}
			wg.Go(func() {
				<-start
				for j := 0; j < 3; j++ {
					if err := repo.ReplaceVendorProxies(ctx, vendor.ID, desired); err != nil {
						failures <- err
						return
					}
				}
			})
		}
		close(start)
		wg.Wait()
		close(failures)
		for err := range failures {
			t.Error(err)
		}
		got, err := repo.GetVendorProxies(ctx, vendor.ID)
		if err != nil || !(slices.Equal(got, left) || slices.Equal(got, right)) {
			t.Fatalf("incomplete replacement %v, %v", got, err)
		}
		if !original.Equal(timestamp(t)) {
			t.Fatal("existing grant timestamp changed")
		}
	})
	t.Run("insert failure rolls back preceding removal", func(t *testing.T) {
		before, err := repo.GetVendorProxies(ctx, vendor.ID)
		if err != nil {
			t.Fatal(err)
		}
		// Reject exactly one synthetic grant after the replacement has removed old rows.
		// Scope the constraint to this test's generated IDs in the disposable database.
		constraint := fmt.Sprintf("fixture_proxy_failure_%d", vendor.ID)
		ddl := fmt.Sprintf("ALTER TABLE vendor_proxy_bindings ADD CONSTRAINT %s CHECK (vendor_id<>%d OR proxy_id<>%d) NOT VALID", constraint, vendor.ID, ids[3])
		if _, err := db.ExecContext(ctx, ddl); err != nil {
			t.Fatal(err)
		}
		defer db.ExecContext(ctx, "ALTER TABLE vendor_proxy_bindings DROP CONSTRAINT "+constraint)
		if err := repo.ReplaceVendorProxies(ctx, vendor.ID, []int64{ids[3]}); err == nil {
			t.Fatal("expected insert failure")
		}
		after, err := repo.GetVendorProxies(ctx, vendor.ID)
		if err != nil || !slices.Equal(before, after) || !original.Equal(timestamp(t)) {
			t.Fatalf("rollback did not preserve grants %v, %v", after, err)
		}
	})
}
