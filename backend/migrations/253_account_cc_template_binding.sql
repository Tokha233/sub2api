-- Persist the CC disguise template selected for an account.  Older builds
-- stored this relation in accounts.extra, so retain those bindings when they
-- reference an existing template.
ALTER TABLE accounts ADD COLUMN IF NOT EXISTS cc_template_id BIGINT NULL;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'accounts_cc_template_id_fkey'
          AND conrelid = 'accounts'::regclass
    ) THEN
        ALTER TABLE accounts
            ADD CONSTRAINT accounts_cc_template_id_fkey
            FOREIGN KEY (cc_template_id) REFERENCES cc_disguise_templates(id) ON DELETE SET NULL;
    END IF;
END
$$;

WITH legacy_bindings AS (
    SELECT
        id,
        CASE
            WHEN extra ->> 'cc_template_id' ~ '^[1-9][0-9]{0,18}$'
                THEN (extra ->> 'cc_template_id')::NUMERIC
            WHEN extra ->> 'cc_disguise_template_id' ~ '^[1-9][0-9]{0,18}$'
                THEN (extra ->> 'cc_disguise_template_id')::NUMERIC
            ELSE NULL
        END AS template_id
    FROM accounts
    WHERE cc_template_id IS NULL
), valid_bindings AS (
    SELECT legacy.id AS account_id, template.id AS template_id
    FROM legacy_bindings AS legacy
    JOIN cc_disguise_templates AS template
      ON template.id::NUMERIC = legacy.template_id
)
UPDATE accounts AS account
SET cc_template_id = binding.template_id
FROM valid_bindings AS binding
WHERE account.id = binding.account_id;

CREATE INDEX IF NOT EXISTS idx_accounts_cc_template_id
    ON accounts(cc_template_id)
    WHERE cc_template_id IS NOT NULL;

COMMENT ON COLUMN accounts.cc_template_id IS
    'CC disguise template applied to Anthropic OAuth/setup-token requests';
