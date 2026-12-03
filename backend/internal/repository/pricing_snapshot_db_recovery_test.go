package repository

import (
	"context"
	"database/sql"
	"os"
	"testing"

	"github.com/Wei-Shaw/sub2api/internal/service"
	_ "github.com/lib/pq"
)

func TestRecoveredPricingSnapshotPostgreSQL(t *testing.T) {
	dsn := os.Getenv("SUB2API_RECOVERY_PRICING_DSN")
	if dsn == "" {
		t.Skip("requires the local synthetic pricing database")
	}
	db, err := sql.Open("postgres", dsn)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	ctx := context.Background()
	var dbname string
	if err := db.QueryRowContext(ctx, "SELECT current_database()").Scan(&dbname); err != nil || dbname != "sub2api_recovery_pricing_test" {
		t.Fatal("expected the dedicated test database", err)
	}
	repo := &usageLogRepository{sql: db}
	price := 1.25
	for _, method := range []string{"single", "single-no-result", "batch", "batch-best-effort"} {
		t.Run(method, func(t *testing.T) {
			log := &service.UsageLog{RequestID: "pricing-recovery-" + method, UserID: 1, APIKeyID: 711001, AccountID: 711001, Model: "pricing-fixture", InputTokens: 3, OutputTokens: 1, PricingSnapshot: &service.PricingSnapshot{Version: 1, Model: "pricing-fixture", Source: "fixture", Standard: service.PricingSnapshotRates{Input: &price}}}
			log.CacheCreation30mTokens, log.CacheCreation12hTokens = 3, 9
			var fiveMin, oneHour *float64
			zero, positive := 0.0, 0.75
			switch method {
			case "single":
				fiveMin, oneHour = &zero, &positive
			case "single-no-result":
				oneHour = &positive
			case "batch":
				fiveMin, oneHour = &positive, &zero
			}
			log.CacheCreation5mCost, log.CacheCreation1hCost = fiveMin, oneHour
			log.TraceID, log.MRTraceID, log.MRRequestID = " ccg-fixture ", " mr-fixture ", " request-fixture "

			if _, err := db.ExecContext(ctx, "DELETE FROM usage_logs WHERE request_id=$1 AND api_key_id=$2", log.RequestID, log.APIKeyID); err != nil {
				t.Fatal(err)
			}
			prepared := prepareUsageLogInsert(log)
			key := usageLogBatchKey(log.RequestID, log.APIKeyID)
			switch method {
			case "single":
				inserted, err := repo.Create(ctx, log)
				if err != nil || !inserted {
					t.Fatal("insert", err)
				}
			case "single-no-result":
				if err := execUsageLogInsertNoResult(ctx, db, prepared); err != nil {
					t.Fatal(err)
				}
			case "batch":
				added, _, _, err := repo.batchInsertUsageLogs(db, []string{key}, map[string]usageLogInsertPrepared{key: prepared})
				if err != nil || !added[key] {
					t.Fatal("insert batch", err)
				}
			case "batch-best-effort":
				query, args := buildUsageLogBestEffortInsertQuery([]usageLogInsertPrepared{prepared})
				if _, err := db.ExecContext(ctx, query, args...); err != nil {
					t.Fatal(err)
				}
			}
			row := db.QueryRowContext(ctx, "SELECT "+usageLogSelectColumns+" FROM usage_logs WHERE request_id=$1 AND api_key_id=$2", log.RequestID, log.APIKeyID)
			stored, err := scanUsageLog(row)
			if err != nil || stored == nil || stored.PricingSnapshot == nil || stored.PricingSnapshot.InputPrice == nil || *stored.PricingSnapshot.InputPrice != price {
				t.Fatalf("stored snapshot mismatch, err=%v", err)
			}
			if stored.CacheCreation30mTokens != 0 || stored.CacheCreation12hTokens != 0 {
				t.Fatal("the deployed insert leaves both OpenAI cache TTL token columns at their database defaults")
			}
			sameAmount := func(a, b *float64) bool {
				if a == nil || b == nil {
					return a == nil && b == nil
				}
				return *a == *b
			}
			if !sameAmount(stored.CacheCreation5mCost, fiveMin) || !sameAmount(stored.CacheCreation1hCost, oneHour) {
				t.Fatal("cache cost or nullability changed during write/read")
			}
			if stored.TraceID != "ccg-fixture" || stored.MRTraceID != "mr-fixture" || stored.MRRequestID != "request-fixture" {
				t.Fatal("usage correlation fields changed")
			}

		})
	}
}
