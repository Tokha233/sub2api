CREATE TABLE IF NOT EXISTS policy_templates (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(255) NOT NULL UNIQUE,
    type        VARCHAR(50)  NOT NULL DEFAULT 'custom',
    base_rpm    INT,
    base_tpm    BIGINT,
    concurrency INT,
    max_sessions INT,
    is_default  BOOLEAN NOT NULL DEFAULT FALSE,
    description TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Canonical account-policy-template contract used by the admin panel. These
-- additions are idempotent so installations that created the first draft of
-- this table can be upgraded in place.
ALTER TABLE policy_templates ADD COLUMN IF NOT EXISTS group_ids BIGINT[] NOT NULL DEFAULT '{}';
ALTER TABLE policy_templates ADD COLUMN IF NOT EXISTS policy JSONB NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE policy_templates ADD COLUMN IF NOT EXISTS account_options JSONB NOT NULL DEFAULT '{}'::jsonb;

CREATE UNIQUE INDEX IF NOT EXISTS idx_policy_templates_default
    ON policy_templates(is_default) WHERE is_default = TRUE;
