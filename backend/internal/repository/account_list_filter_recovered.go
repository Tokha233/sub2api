package repository

import (
	"context"
	"strings"
	"time"

	entsql "entgo.io/ent/dialect/sql"
	dbent "github.com/Wei-Shaw/sub2api/ent"
	"github.com/Wei-Shaw/sub2api/ent/predicate"
	"github.com/Wei-Shaw/sub2api/internal/service"
)

// The template consists of static SQL extracted from the original server on a fixture database.
// Each marker is emitted through the dialect builder as a bound argument.
func accountFilterPredicate(template string, args ...any) predicate.Account {
	return func(s *entsql.Selector) {
		s.Where(entsql.P(func(b *entsql.Builder) {
			for i, part := range strings.Split(template, "@bind@") {
				if i > 0 {
					b.Arg(args[i-1])
				}
				b.WriteString(part)
			}
		}))
	}
}

func (r *accountRepository) accountCanonicalFilterQuery(f service.AccountListFilters) *dbent.AccountQuery {
	q := r.accountListFilteredQuery(f.Platform, f.Type, "", "", f.GroupID, f.PrivacyMode)
	now := time.Now()
	switch f.Protocol {
	case "chat_completions":
		q = q.Where(accountFilterPredicate(`((NOT ("accounts"."platform" IN ('kimi', 'zhipu', 'deepseek', 'minimax'))) OR CASE WHEN COALESCE(NULLIF(BTRIM("accounts"."credentials"->>'api_protocol'), ''), 'chat_completions') IN ('anthropic', 'responses', 'adaptive') THEN COALESCE(NULLIF(BTRIM("accounts"."credentials"->>'api_protocol'), ''), 'chat_completions') ELSE 'chat_completions' END = @bind@)`, f.Protocol))
	case "adaptive":
		q = q.Where(accountFilterPredicate(`("accounts"."platform" IN ('kimi', 'zhipu', 'deepseek', 'minimax') AND CASE WHEN COALESCE(NULLIF(BTRIM("accounts"."credentials"->>'api_protocol'), ''), 'chat_completions') IN ('anthropic', 'responses', 'adaptive') THEN COALESCE(NULLIF(BTRIM("accounts"."credentials"->>'api_protocol'), ''), 'chat_completions') ELSE 'chat_completions' END = @bind@)`, f.Protocol))
	case "anthropic":
		q = q.Where(accountFilterPredicate(`("accounts"."platform" IN ('kimi', 'zhipu', 'deepseek', 'minimax') AND CASE WHEN COALESCE(NULLIF(BTRIM("accounts"."credentials"->>'api_protocol'), ''), 'chat_completions') IN ('anthropic', 'responses', 'adaptive') THEN COALESCE(NULLIF(BTRIM("accounts"."credentials"->>'api_protocol'), ''), 'chat_completions') ELSE 'chat_completions' END = @bind@)`, f.Protocol))
	case "responses":
		q = q.Where(accountFilterPredicate(`("accounts"."platform" IN ('kimi', 'deepseek', 'minimax') AND CASE WHEN COALESCE(NULLIF(BTRIM("accounts"."credentials"->>'api_protocol'), ''), 'chat_completions') IN ('anthropic', 'responses', 'adaptive') THEN COALESCE(NULLIF(BTRIM("accounts"."credentials"->>'api_protocol'), ''), 'chat_completions') ELSE 'chat_completions' END = @bind@)`, f.Protocol))
	}
	switch f.Status {
	case "active":
		q = q.Where(accountFilterPredicate(`"accounts"."status" = 'active'`))
	case "disabled":
		q = q.Where(accountFilterPredicate(`"accounts"."status" = 'disabled'`))
	case "error":
		q = q.Where(accountFilterPredicate(`"accounts"."status" = 'error'`))
	case "available":
		q = q.Where(accountFilterPredicate(`((((("accounts"."status" = 'active' AND "accounts"."schedulable") AND (NOT "accounts"."auto_pause_on_expired" OR "accounts"."expires_at" IS NULL OR "accounts"."expires_at" > @bind@)) AND ("accounts"."overload_until" IS NULL OR "accounts"."overload_until" <= @bind@)) AND ("accounts"."rate_limit_reset_at" IS NULL OR "accounts"."rate_limit_reset_at" <= @bind@)) AND ("accounts"."temp_unschedulable_until" IS NULL OR "accounts"."temp_unschedulable_until" <= @bind@))`, now, now, now, now))
	case "cooldown":
		q = q.Where(accountFilterPredicate(`("accounts"."status" = 'active' AND ("accounts"."rate_limit_reset_at" > @bind@ OR "accounts"."overload_until" > @bind@ OR "accounts"."temp_unschedulable_until" > @bind@))`, now, now, now))
	case "unschedulable":
		q = q.Where(accountFilterPredicate(`((("accounts"."status" = 'active' AND NOT "accounts"."schedulable") AND ("accounts"."rate_limit_reset_at" IS NULL OR "accounts"."rate_limit_reset_at" <= @bind@)) AND ("accounts"."temp_unschedulable_until" IS NULL OR "accounts"."temp_unschedulable_until" <= NOW()))`, now))
	case "revoked":
		q = q.Where(accountFilterPredicate(`("accounts"."status" = 'error' AND ("accounts"."error_message" ILIKE '%token revoked%' OR "accounts"."error_message" ILIKE '%credential revoked%' OR "accounts"."error_message" ILIKE '%token\_invalidated%' OR "accounts"."error_message" ILIKE '%token\_revoked%'))`))
	case "fable_available":
		q = q.Where(accountFilterPredicate(`(((((("accounts"."status" = 'active' AND "accounts"."schedulable") AND (NOT "accounts"."auto_pause_on_expired" OR "accounts"."expires_at" IS NULL OR "accounts"."expires_at" > @bind@)) AND ("accounts"."overload_until" IS NULL OR "accounts"."overload_until" <= @bind@)) AND ("accounts"."rate_limit_reset_at" IS NULL OR "accounts"."rate_limit_reset_at" <= @bind@)) AND ("accounts"."temp_unschedulable_until" IS NULL OR "accounts"."temp_unschedulable_until" <= @bind@)) AND (NOT (COALESCE((CASE WHEN "accounts"."extra" #>> '{model_rate_limits,claude-fable-5,rate_limit_reset_at}' ~ '^\d{4}-\d{2}-\d{2}T' THEN ("accounts"."extra" #>> '{model_rate_limits,claude-fable-5,rate_limit_reset_at}')::timestamptz END) > @bind@, FALSE) OR COALESCE((CASE WHEN "accounts"."extra" #>> '{passive_usage_7d_oi_reset}' ~ '^\d+(\.\d+)?$' AND "accounts"."extra" #>> '{passive_usage_7d_oi_utilization}' ~ '^\d+(\.\d+)?$' AND ("accounts"."extra" #>> '{passive_usage_7d_oi_utilization}')::numeric >= 1 THEN to_timestamp(("accounts"."extra" #>> '{passive_usage_7d_oi_reset}')::double precision) END) > @bind@, FALSE))))`, now, now, now, now, now, now))
	case "rate_limited":
		q = q.Where(accountFilterPredicate(`(("accounts"."status" = 'active' AND "accounts"."rate_limit_reset_at" > @bind@) AND ("accounts"."temp_unschedulable_until" IS NULL OR "accounts"."temp_unschedulable_until" <= NOW()))`, now))
	case "temp_unschedulable":
		q = q.Where(accountFilterPredicate(`("accounts"."status" = 'active' AND ((NOT ("accounts"."temp_unschedulable_until" IS NULL)) AND "accounts"."temp_unschedulable_until" > NOW()))`))
	case "identity_verification_required":
		q = q.Where(accountFilterPredicate(`("accounts"."status" = 'error' AND "accounts"."error_message" ILIKE '%identity verification%')`))
	}
	if f.OwnerVendorID != nil {
		if *f.OwnerVendorID == 0 {
			q = q.Where(accountFilterPredicate(`NOT EXISTS (SELECT 1 FROM vendor_account_bindings vab WHERE vab.account_id = "accounts"."id")`))
		} else {
			q = q.Where(accountFilterPredicate(`EXISTS (SELECT 1 FROM vendor_account_bindings vab WHERE vab.account_id = "accounts"."id" AND vab.vendor_id = @bind@)`, *f.OwnerVendorID))
		}
	}
	if f.OwnerAdminID != nil {
		q = q.Where(accountFilterPredicate(`"accounts"."created_by" = @bind@`, *f.OwnerAdminID))
	}
	if f.Query != "" {
		pattern := "%" + escapedAccountSearch(strings.ToLower(f.Query)) + "%"
		q = q.Where(accountFilterPredicate(`("accounts"."name" ILIKE @bind@ OR LOWER(COALESCE("accounts"."credentials"->>'email', '')) LIKE @bind@ ESCAPE '\' OR LOWER(COALESCE("accounts"."credentials"->>'email_address', '')) LIKE @bind@ ESCAPE '\' OR LOWER(COALESCE("accounts"."extra"->>'email', '')) LIKE @bind@ ESCAPE '\' OR LOWER(COALESCE("accounts"."extra"->>'email_address', '')) LIKE @bind@ ESCAPE '\' OR EXISTS (SELECT "accounts_edge"."id" FROM "accounts" AS "accounts_edge" WHERE ("accounts"."parent_account_id" = "accounts_edge"."id" AND "accounts_edge"."deleted_at" IS NULL) AND (LOWER(COALESCE("accounts_edge"."credentials"->>'email', '')) LIKE @bind@ ESCAPE '\' OR LOWER(COALESCE("accounts_edge"."credentials"->>'email_address', '')) LIKE @bind@ ESCAPE '\' OR LOWER(COALESCE("accounts_edge"."extra"->>'email', '')) LIKE @bind@ ESCAPE '\' OR LOWER(COALESCE("accounts_edge"."extra"->>'email_address', '')) LIKE @bind@ ESCAPE '\')))`, pattern, pattern, pattern, pattern, pattern, pattern, pattern, pattern, pattern))
	}
	if f.RecoveryWithinMinutes > 0 {
		end := now.Add(time.Duration(f.RecoveryWithinMinutes) * time.Minute)
		q = q.Where(accountFilterPredicate(`(("accounts"."rate_limit_reset_at" > @bind@ AND "accounts"."rate_limit_reset_at" <= @bind@) OR ("accounts"."overload_until" > @bind@ AND "accounts"."overload_until" <= @bind@) OR ("accounts"."temp_unschedulable_until" > @bind@ AND "accounts"."temp_unschedulable_until" <= @bind@))`, now, end, now, end, now, end))
	}
	if f.FableRecoveryWithinMinutes > 0 {
		end := now.Add(time.Duration(f.FableRecoveryWithinMinutes) * time.Minute)
		q = q.Where(accountFilterPredicate(`(COALESCE((CASE WHEN "accounts"."extra" #>> '{model_rate_limits,claude-fable-5,rate_limit_reset_at}' ~ '^\d{4}-\d{2}-\d{2}T' THEN ("accounts"."extra" #>> '{model_rate_limits,claude-fable-5,rate_limit_reset_at}')::timestamptz END) > @bind@ AND (CASE WHEN "accounts"."extra" #>> '{model_rate_limits,claude-fable-5,rate_limit_reset_at}' ~ '^\d{4}-\d{2}-\d{2}T' THEN ("accounts"."extra" #>> '{model_rate_limits,claude-fable-5,rate_limit_reset_at}')::timestamptz END) <= @bind@, FALSE) OR COALESCE((CASE WHEN "accounts"."extra" #>> '{passive_usage_7d_oi_reset}' ~ '^\d+(\.\d+)?$' AND "accounts"."extra" #>> '{passive_usage_7d_oi_utilization}' ~ '^\d+(\.\d+)?$' AND ("accounts"."extra" #>> '{passive_usage_7d_oi_utilization}')::numeric >= 1 THEN to_timestamp(("accounts"."extra" #>> '{passive_usage_7d_oi_reset}')::double precision) END) > @bind@ AND (CASE WHEN "accounts"."extra" #>> '{passive_usage_7d_oi_reset}' ~ '^\d+(\.\d+)?$' AND "accounts"."extra" #>> '{passive_usage_7d_oi_utilization}' ~ '^\d+(\.\d+)?$' AND ("accounts"."extra" #>> '{passive_usage_7d_oi_utilization}')::numeric >= 1 THEN to_timestamp(("accounts"."extra" #>> '{passive_usage_7d_oi_reset}')::double precision) END) <= @bind@, FALSE))`, now, end, now, end))
	}
	return q
}

func (r *accountRepository) ListAllWithAccountFilters(ctx context.Context, filters service.AccountListFilters) ([]service.Account, error) {
	rows, err := r.accountCanonicalFilterQuery(filters).All(ctx)
	if err != nil {
		return nil, err
	}
	return r.accountsToService(ctx, rows)
}

func escapedAccountSearch(s string) string {
	return strings.NewReplacer(`\`, `\\`, `%`, `\%`, `_`, `\_`).Replace(s)
}
