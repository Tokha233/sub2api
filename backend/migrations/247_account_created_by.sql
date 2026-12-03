-- Persist immutable account-creator provenance for administrator-scoped
-- reporting. Existing rows intentionally remain NULL because their creator is
-- unknown; assigning them to the administrator running this migration would
-- fabricate ownership history.
ALTER TABLE accounts
    ADD COLUMN IF NOT EXISTS created_by BIGINT;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'accounts_created_by_fkey'
          AND conrelid = 'accounts'::regclass
    ) THEN
        ALTER TABLE accounts
            ADD CONSTRAINT accounts_created_by_fkey
            FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL;
    END IF;
END
$$;

CREATE INDEX IF NOT EXISTS idx_accounts_created_by
    ON accounts(created_by)
    WHERE deleted_at IS NULL;

COMMENT ON COLUMN accounts.created_by IS
    'Authenticated administrator that created the account; NULL when unknown';
