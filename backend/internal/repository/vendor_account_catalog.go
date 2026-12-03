package repository

import (
	"context"
	"database/sql"
	"errors"
	"strconv"
	"strings"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/pkg/timezone"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"github.com/lib/pq"
)

// A historical binding can have multiple owners. Use the earliest binding for both
// the public identity and permission to see configured names, diagnostics and costs.
const vendorCatalog = `WITH owners AS (
	SELECT DISTINCT ON (account_id) account_id, vendor_id FROM vendor_account_bindings
	ORDER BY account_id, created_at ASC NULLS LAST, vendor_id
), catalog AS (
	SELECT a.id, CASE WHEN o.vendor_id=$1 THEN a.name ELSE CONCAT('账号 #',a.id) END AS name,
		a.platform, a.type,
		CASE WHEN a.platform IN ('kimi','zhipu','deepseek','minimax') AND protocol IN ('chat_completions','anthropic','adaptive') THEN protocol
		     WHEN a.platform IN ('kimi','deepseek','minimax') AND protocol='responses' THEN protocol
		     ELSE 'chat_completions' END AS api_protocol,
		a.status, CASE WHEN o.vendor_id=$1 THEN COALESCE(a.error_message,'') ELSE '' END AS error_message,
		a.schedulable, a.concurrency, a.priority, a.last_used_at, a.created_at, a.rate_limited_at, a.rate_limit_reset_at,
		a.overload_until, a.temp_unschedulable_until,
		CASE WHEN o.vendor_id=$1 THEN COALESCE(a.temp_unschedulable_reason,'') ELSE '' END AS reason,
		o.vendor_id, CASE WHEN o.vendor_id=$1 THEN COALESCE(v.username,'')
		                  WHEN o.vendor_id IS NULL THEN '平台/管理员' ELSE '其他供应商' END AS username,
		ARRAY(SELECT ag.group_id FROM account_groups ag WHERE ag.account_id=a.id ORDER BY ag.priority, ag.group_id) AS group_ids,
		o.vendor_id IS DISTINCT FROM $1 AS read_only,
		CASE WHEN a.extra->>'max_sessions' ~ '^[0-9]{1,9}$' THEN (a.extra->>'max_sessions')::int END AS max_sessions,
		CASE WHEN a.extra->>'base_rpm' ~ '^[0-9]{1,9}$' THEN (a.extra->>'base_rpm')::int END AS base_rpm,
		CASE WHEN a.extra->>'session_idle_timeout_minutes' ~ '^[0-9]{1,6}$' THEN (a.extra->>'session_idle_timeout_minutes')::int END AS idle_minutes,
		(a.cc_template_id IS NOT NULL OR COALESCE(a.extra->>'enable_tls_fingerprint','false')='true'
		 OR COALESCE(a.extra->>'session_id_masking_enabled','false')='true') AS disguise_enabled,
		a.parent_account_id, a.proxy_id,
		CASE WHEN a.extra->>'quota_limit' ~ '^[0-9]+(\.[0-9]+)?$' THEN (a.extra->>'quota_limit')::float8 END AS quota_limit,
		CASE WHEN a.extra->>'quota_daily_limit' ~ '^[0-9]+(\.[0-9]+)?$' THEN (a.extra->>'quota_daily_limit')::float8 END AS quota_daily_limit,
		CASE WHEN a.extra->>'quota_weekly_limit' ~ '^[0-9]+(\.[0-9]+)?$' THEN (a.extra->>'quota_weekly_limit')::float8 END AS quota_weekly_limit
	FROM accounts a LEFT JOIN owners o ON o.account_id=a.id LEFT JOIN vendors v ON v.id=o.vendor_id
	CROSS JOIN LATERAL (VALUES (COALESCE(NULLIF(BTRIM(a.credentials->>'api_protocol'),''),'chat_completions'))) AS p(protocol)
	WHERE a.deleted_at IS NULL
)`

func catalogSummaryFields(a *model.VendorAccountSummary) []any {
	return []any{&a.ID, &a.Name, &a.Platform, &a.Type, &a.Protocol, &a.Status, &a.ErrorMessage, &a.Schedulable,
		&a.Concurrency, &a.Priority, &a.LastUsedAt, &a.CreatedAt, &a.RateLimitedAt, &a.RateLimitResetAt,
		&a.OverloadUntil, &a.TempUnschedulableUntil, &a.TempUnschedulableReason, &a.OwnerVendorID, &a.OwnerUsername,
		pq.Array(&a.GroupIDs), &a.ReadOnly, &a.MaxSessions, &a.BaseRPM, &a.SessionIdleTimeoutMinutes, &a.DisguiseEnabled,
		&a.ParentAccountID, &a.ProxyID, &a.QuotaLimit, &a.QuotaDailyLimit, &a.QuotaWeeklyLimit}
}

// Both views use the same observation instant. visible_ids restricts the page's work and
// carries ownership into SQL so that read-only records never receive a financial value.
var catalogMetrics = `, ledger AS (
	SELECT ul.account_id,
		SUM(` + usageLogAccountCostExpression("ul") + `) FILTER (WHERE NOT i.read_only) AS total,
		SUM(` + usageLogAccountCostExpression("ul") + `) FILTER (WHERE NOT i.read_only AND ul.created_at >= $3) AS today,
		SUM(` + usageLogInclusiveAccountCostExpression("ul") + `) FILTER (WHERE NOT i.read_only) AS inclusive_total,
		SUM(` + usageLogInclusiveAccountCostExpression("ul") + `) FILTER (WHERE NOT i.read_only AND ul.created_at >= $3) AS inclusive_today,
		COUNT(*) FILTER (WHERE ul.created_at >= $2::timestamptz - INTERVAL '24 hours') AS successes,
		COUNT(*) FILTER (WHERE ul.created_at >= date_trunc('minute',$2::timestamptz)) AS rpm
	FROM visible_ids i JOIN usage_logs ul ON ul.account_id=i.id
	WHERE ul.created_at < $2 AND (NOT i.read_only OR ul.created_at >= $2::timestamptz - INTERVAL '24 hours')
	GROUP BY ul.account_id
), errors AS (
	SELECT account_id, COUNT(*) AS failures,
		COUNT(*) FILTER (WHERE COALESCE(upstream_status_code,status_code,0)=429) AS limited,
		COUNT(*) FILTER (WHERE created_at >= date_trunc('minute',$2::timestamptz)) AS rpm
	FROM visible_ids JOIN ops_error_logs ON account_id=visible_ids.id
	WHERE created_at >= $2::timestamptz - INTERVAL '24 hours' AND created_at < $2 AND ` + poolFailurePredicate + `
	GROUP BY account_id
), metrics AS (
	SELECT i.id, CASE WHEN NOT i.read_only THEN COALESCE(total,0) END AS total_cost,
		CASE WHEN NOT i.read_only THEN COALESCE(today,0) END AS today_cost,
		CASE WHEN NOT i.read_only THEN COALESCE(inclusive_total,0) END AS inclusive_total,
		CASE WHEN NOT i.read_only THEN COALESCE(inclusive_today,0) END AS inclusive_today,
		COALESCE(successes,0) AS successes, COALESCE(failures,0) AS failures, COALESCE(limited,0) AS limited,
		COALESCE(ledger.rpm,0)+COALESCE(errors.rpm,0) AS rpm
	FROM visible_ids i LEFT JOIN ledger ON ledger.account_id=i.id LEFT JOIN errors ON errors.account_id=i.id
)`

const catalogMetricColumns = `m.total_cost, m.today_cost, m.inclusive_total, m.inclusive_today, m.successes, m.failures, m.limited, m.rpm`

func catalogMetricFields(a *model.VendorAccountSummary) []any {
	return []any{&a.TotalCost, &a.TodayCost, &a.TotalCostIncludingZeroOutput, &a.TodayCostIncludingZeroOutput,
		&a.SuccessCount24h, &a.FailureCount24h, &a.LimitedCount24h, &a.CurrentRPM}
}

func setCatalogSuccessRate(a *model.VendorAccountSummary) {
	if count := a.SuccessCount24h + a.FailureCount24h; count > 0 {
		rate := float64(a.SuccessCount24h) * 100 / float64(count)
		a.SuccessRate24h = &rate
	}
}

func (r *vendorRepository) GetVendorVisibleAccountSummaries(ctx context.Context, vendorID int64) ([]*model.VendorAccountSummary, error) {
	return r.VendorPoolAccounts(ctx, vendorID, timezone.Now())
}

func (r *vendorRepository) VendorPoolAccounts(ctx context.Context, vendorID int64, observed time.Time) ([]*model.VendorAccountSummary, error) {
	if vendorID <= 0 {
		return nil, service.ErrVendorScopeRequired
	}
	query := vendorCatalog + `, visible_ids AS (SELECT id,read_only FROM catalog)` + catalogMetrics +
		` SELECT c.*, ` + catalogMetricColumns + ` FROM catalog c JOIN metrics m USING(id) ORDER BY COALESCE(m.total_cost,0) DESC, c.id`
	rows, err := r.db.QueryContext(ctx, query, vendorID, observed, timezone.StartOfDay(observed))
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	accounts := make([]*model.VendorAccountSummary, 0)
	for rows.Next() {
		a := new(model.VendorAccountSummary)
		if err := rows.Scan(append(catalogSummaryFields(a), catalogMetricFields(a)...)...); err != nil {
			return nil, err
		}
		setCatalogSuccessRate(a)
		accounts = append(accounts, a)
	}
	return accounts, rows.Err()
}

type catalogArgs []any

func (args *catalogArgs) bind(v any) string {
	*args = append(*args, v)
	return "$" + strconv.Itoa(len(*args))
}

func catalogWhere(f service.VendorAccountPoolFilters, args *catalogArgs) string {
	var terms []string
	if q := strings.TrimSpace(f.Query); q != "" {
		escaped := strings.NewReplacer(`\`, `\\`, "%", `\%`, "_", `\_`).Replace(strings.ToLower(q))
		param := args.bind("%" + escaped + "%")
		terms = append(terms, `(lower(name) LIKE `+param+` OR (NOT read_only AND lower(username) LIKE `+param+
			`) OR lower(platform) LIKE `+param+` OR lower(type) LIKE `+param+` OR lower(status) LIKE `+param+
			` OR lower(api_protocol) LIKE `+param+` OR id::text LIKE `+param+`)`)
	}
	for _, filter := range []struct{ column, value string }{{"platform", f.Platform}, {"type", f.Type}, {"status", f.Status}} {
		if value := strings.TrimSpace(filter.value); value != "" {
			terms = append(terms, "lower("+filter.column+")=lower("+args.bind(value)+")")
		}
	}
	if value := strings.TrimSpace(f.Protocol); value != "" {
		terms = append(terms, "api_protocol="+args.bind(value))
	}
	switch group := strings.ToLower(strings.TrimSpace(f.GroupID)); group {
	case "", "all":
	case "ungrouped":
		terms = append(terms, "cardinality(group_ids)=0")
	default:
		terms = append(terms, args.bind(group)+"::bigint=ANY(group_ids)")
	}
	if strings.EqualFold(strings.TrimSpace(f.Owner), "mine") {
		terms = append(terms, "NOT read_only")
	}
	if len(terms) == 0 {
		return ""
	}
	return " WHERE " + strings.Join(terms, " AND ")
}

func catalogOrder(f service.VendorAccountPoolFilters, args *catalogArgs, now time.Time) string {
	direction := " ASC"
	if strings.EqualFold(strings.TrimSpace(f.SortOrder), "desc") {
		direction = " DESC"
	}
	key := strings.ToLower(strings.TrimSpace(f.SortBy))
	column := key
	nulls := ""
	switch key {
	case "name", "status", "priority":
	case "owner":
		column = "COALESCE(username,'')"
	case "created_at", "last_used_at":
		nulls = " NULLS LAST"
	case "today_cost", "total_cost":
		window := ""
		if key == "today_cost" {
			window = " AND ul.created_at >= " + args.bind(timezone.StartOfDay(now))
		}
		column = "CASE WHEN read_only THEN NULL ELSE (SELECT COALESCE(SUM(" + usageLogAccountCostExpression("ul") +
			"),0) FROM usage_logs ul WHERE ul.account_id=catalog.id" + window + ") END"
		nulls = " NULLS LAST"
	case "req_24h", "limited_24h", "success":
		start := args.bind(now.Add(-24 * time.Hour))
		failures := " FROM ops_error_logs WHERE account_id=catalog.id AND created_at >= " + start + " AND " + poolFailurePredicate
		if key == "limited_24h" {
			column = "(SELECT COUNT(*)" + failures + " AND COALESCE(upstream_status_code,status_code,0)=429)"
		} else {
			requests := " FROM (SELECT TRUE AS ok FROM usage_logs WHERE account_id=catalog.id AND created_at >= " + start + " UNION ALL SELECT FALSE" + failures + ") requests"
			column = "(SELECT COUNT(*)" + requests + ")"
			if key == "success" {
				column = "(SELECT CASE WHEN COUNT(*)=0 THEN -1::double precision ELSE COUNT(*) FILTER (WHERE ok)::double precision / COUNT(*)::double precision END" + requests + ")"
				nulls = " NULLS LAST"
			}
		}
	default:
		return " ORDER BY id" + direction
	}
	return " ORDER BY " + column + direction + nulls + ", id" + direction
}

func (r *vendorRepository) GetVendorVisibleAccountSummaryPage(ctx context.Context, vendorID int64, page, pageSize int, f service.VendorAccountPoolFilters) ([]*model.VendorAccountSummary, int64, error) {
	if vendorID <= 0 {
		return nil, 0, service.ErrVendorScopeRequired
	}
	page = max(1, page)
	if pageSize <= 0 {
		pageSize = 20
	}
	pageSize = min(pageSize, 100)
	now := timezone.Now()
	args := catalogArgs{vendorID}
	where := catalogWhere(f, &args)
	countArgs := args[:len(args):len(args)]
	order := catalogOrder(f, &args, now)
	limit, offset := args.bind(pageSize), args.bind((page-1)*pageSize)
	// Page membership, its owner projection and usage must describe the same database snapshot.
	tx, err := r.db.BeginTx(ctx, &sql.TxOptions{Isolation: sql.LevelRepeatableRead, ReadOnly: true})
	if err != nil {
		return nil, 0, err
	}
	defer func() { _ = tx.Rollback() }()
	rows, err := tx.QueryContext(ctx, vendorCatalog+" SELECT catalog.*,COUNT(*) OVER() FROM catalog"+where+order+" LIMIT "+limit+" OFFSET "+offset, args...)
	if err != nil {
		return nil, 0, err
	}
	items, total, err := scanCatalogPage(rows)
	if err != nil {
		return nil, 0, err
	}
	if len(items) > 0 {
		err = hydrateCatalogPage(ctx, tx, items)
	} else if page > 1 {
		err = tx.QueryRowContext(ctx, vendorCatalog+" SELECT COUNT(*) FROM catalog"+where, countArgs...).Scan(&total)
	}
	if err != nil {
		return nil, 0, err
	}
	if err = tx.Commit(); err != nil {
		return nil, 0, err
	}
	return items, total, nil
}

func scanCatalogPage(rows *sql.Rows) ([]*model.VendorAccountSummary, int64, error) {
	defer rows.Close()
	items := make([]*model.VendorAccountSummary, 0)
	var total int64
	for rows.Next() {
		a := new(model.VendorAccountSummary)
		if err := rows.Scan(append(catalogSummaryFields(a), &total)...); err != nil {
			return nil, 0, err
		}
		items = append(items, a)
	}
	return items, total, rows.Err()
}

func hydrateCatalogPage(ctx context.Context, tx *sql.Tx, items []*model.VendorAccountSummary) error {
	ids := make([]int64, 0, len(items))
	readOnly := make([]bool, 0, len(items))
	for _, a := range items {
		ids = append(ids, a.ID)
		readOnly = append(readOnly, a.ReadOnly)
	}
	now := timezone.Now()
	query := `WITH visible_ids AS (
		SELECT * FROM UNNEST($1::bigint[],$4::boolean[]) WITH ORDINALITY AS page(id,read_only,position)
	)` + catalogMetrics + " SELECT " + catalogMetricColumns + " FROM visible_ids JOIN metrics m USING(id) ORDER BY position"
	rows, err := tx.QueryContext(ctx, query, pq.Array(ids), now, timezone.StartOfDay(now), pq.Array(readOnly))
	if err != nil {
		return err
	}
	defer rows.Close()
	for _, item := range items {
		if !rows.Next() {
			if err := rows.Err(); err != nil {
				return err
			}
			return errors.New("missing vendor account usage row")
		}
		if err := rows.Scan(catalogMetricFields(item)...); err != nil {
			return err
		}
		setCatalogSuccessRate(item)
	}
	return rows.Err()
}
