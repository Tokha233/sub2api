-- Enforce the reference site's one-owner-per-account semantics.
--
-- Older deployments used (vendor_id, account_id) as the only key, which
-- allowed one account to be credited to multiple vendors.  Preserve every
-- row from a duplicate set in an audit table, retain one deterministic owner,
-- and remove only the extra bindings before installing the unique index.
CREATE TABLE IF NOT EXISTS vendor_account_binding_conflicts (
    id                   BIGSERIAL PRIMARY KEY,
    account_id           BIGINT NOT NULL,
    vendor_id            BIGINT NOT NULL,
    binding_created_at   TIMESTAMPTZ,
    retained             BOOLEAN NOT NULL DEFAULT FALSE,
    detected_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (account_id, vendor_id)
);

-- Serialize cleanup/index creation with account-binding writes.  The migration
-- runner executes regular migrations in a transaction, so this lock is held
-- until both the duplicate cleanup and unique-index creation are committed.
LOCK TABLE vendor_account_bindings IN SHARE ROW EXCLUSIVE MODE;

-- Record all members of each duplicate set.  The earliest binding wins; a
-- vendor-id tie-breaker makes the decision stable even when timestamps match.
WITH ranked AS (
    SELECT
        account_id,
        vendor_id,
        created_at,
        ROW_NUMBER() OVER (
            PARTITION BY account_id
            ORDER BY created_at ASC NULLS LAST, vendor_id ASC
        ) AS owner_rank,
        COUNT(*) OVER (PARTITION BY account_id) AS binding_count
    FROM vendor_account_bindings
), duplicates AS (
    SELECT account_id, vendor_id, created_at, owner_rank
    FROM ranked
    WHERE binding_count > 1
)
INSERT INTO vendor_account_binding_conflicts
    (account_id, vendor_id, binding_created_at, retained)
SELECT account_id, vendor_id, created_at, owner_rank = 1
FROM duplicates
ON CONFLICT (account_id, vendor_id) DO NOTHING;

-- Keep exactly one owner for every account.  Recompute the same deterministic
-- ranking in the delete statement so this remains correct if the migration is
-- inspected or replayed manually.
WITH ranked AS (
    SELECT
        account_id,
        vendor_id,
        ROW_NUMBER() OVER (
            PARTITION BY account_id
            ORDER BY created_at ASC NULLS LAST, vendor_id ASC
        ) AS owner_rank
    FROM vendor_account_bindings
)
DELETE FROM vendor_account_bindings bindings
USING ranked
WHERE bindings.account_id = ranked.account_id
  AND bindings.vendor_id = ranked.vendor_id
  AND ranked.owner_rank > 1;

CREATE UNIQUE INDEX IF NOT EXISTS idx_vendor_account_bindings_account_unique
    ON vendor_account_bindings(account_id);
