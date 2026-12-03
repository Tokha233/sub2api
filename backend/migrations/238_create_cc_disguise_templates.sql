CREATE TABLE IF NOT EXISTS cc_disguise_templates (
    id                   BIGSERIAL    PRIMARY KEY,
    name                 VARCHAR(255) NOT NULL,
    description          TEXT,
    source_type          VARCHAR(50)  NOT NULL DEFAULT 'manual',
    ua                   VARCHAR(500),
    tools_json           JSONB        NOT NULL DEFAULT '[]',
    system_blocks_json   JSONB        NOT NULL DEFAULT '[]',
    is_default           BOOLEAN      NOT NULL DEFAULT FALSE,
    source_version       VARCHAR(50),
    source_har_filename  VARCHAR(255),
    bound_accounts_count INT          NOT NULL DEFAULT 0,
    created_at           TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at           TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS cc_disguise_templates_name_unique
    ON cc_disguise_templates (name);

-- 最多只允许一行 is_default=true
CREATE UNIQUE INDEX IF NOT EXISTS cc_disguise_templates_single_default
    ON cc_disguise_templates (is_default)
    WHERE is_default = TRUE;
