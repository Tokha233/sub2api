-- Complete the account-policy-template contract for databases that applied
-- the original 244 migration before these columns were introduced.
ALTER TABLE policy_templates
    ADD COLUMN IF NOT EXISTS group_ids BIGINT[] NOT NULL DEFAULT '{}';

ALTER TABLE policy_templates
    ADD COLUMN IF NOT EXISTS policy JSONB NOT NULL DEFAULT '{}'::jsonb;

ALTER TABLE policy_templates
    ADD COLUMN IF NOT EXISTS account_options JSONB NOT NULL DEFAULT '{}'::jsonb;
