CREATE TABLE IF NOT EXISTS claude_openai_model_mappings (
    id                      BIGSERIAL PRIMARY KEY,
    downstream_model_prefix VARCHAR(255) NOT NULL,
    upstream_model          VARCHAR(255) NOT NULL,
    account_type            VARCHAR(50)  NOT NULL DEFAULT 'oauth',
    effort                  VARCHAR(50)  NOT NULL DEFAULT '',
    enabled                 BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at              TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at              TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_claude_openai_model_mappings_prefix ON claude_openai_model_mappings(downstream_model_prefix);
