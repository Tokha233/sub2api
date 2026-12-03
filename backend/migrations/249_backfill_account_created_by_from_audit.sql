-- Backfill creator provenance for legacy accounts only when one successful,
-- user-bound administrator create audit matches the persisted account exactly.
-- Ambiguous, malformed, shared-admin-key, and unmatched history remains NULL.

CREATE TEMP TABLE IF NOT EXISTS omnixai_account_creator_audit_candidates (
    actor_user_id BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL,
    payload JSONB NOT NULL
) ON COMMIT DROP;

TRUNCATE omnixai_account_creator_audit_candidates;

DO $$
DECLARE
    audit_row RECORD;
    parsed_payload JSONB;
BEGIN
    FOR audit_row IN
        SELECT actor_user_id, created_at, request_body
        FROM audit_logs
        WHERE action = 'admin.accounts.create'
          AND method = 'POST'
          AND path = '/api/v1/admin/accounts'
          AND auth_method = 'jwt'
          AND actor_user_id IS NOT NULL
          AND status_code >= 200
          AND status_code < 400
    LOOP
        BEGIN
            parsed_payload := audit_row.request_body::JSONB;
        EXCEPTION WHEN OTHERS THEN
            CONTINUE;
        END;

        IF JSONB_TYPEOF(parsed_payload) <> 'object' THEN
            CONTINUE;
        END IF;

        INSERT INTO omnixai_account_creator_audit_candidates (actor_user_id, created_at, payload)
        VALUES (audit_row.actor_user_id, audit_row.created_at, parsed_payload);
    END LOOP;
END
$$;

WITH candidate_matches AS (
    SELECT
        a.id AS account_id,
        c.actor_user_id
    FROM accounts a
    JOIN omnixai_account_creator_audit_candidates c
      ON LOWER(BTRIM(c.payload->>'name')) = LOWER(BTRIM(a.name))
     AND LOWER(BTRIM(c.payload->>'platform')) = LOWER(BTRIM(a.platform))
     AND LOWER(BTRIM(c.payload->>'type')) = LOWER(BTRIM(a.type))
     AND c.created_at >= a.created_at
     AND c.created_at <= a.created_at + INTERVAL '15 minutes'
    JOIN users u
      ON u.id = c.actor_user_id
     AND u.role = 'admin'
    WHERE a.created_by IS NULL
      AND a.deleted_at IS NULL
), unique_matches AS (
    SELECT
        account_id,
        MIN(actor_user_id) AS actor_user_id
    FROM candidate_matches
    GROUP BY account_id
    HAVING COUNT(*) = 1
       AND COUNT(DISTINCT actor_user_id) = 1
)
UPDATE accounts a
SET created_by = unique_matches.actor_user_id
FROM unique_matches
WHERE a.id = unique_matches.account_id
  AND a.created_by IS NULL;
