-- Bounded, sanitized request/response snapshots for administrator diagnostics.
-- Capture code redacts credentials and enforces size limits before persistence.

SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '10min';

CREATE TABLE IF NOT EXISTS ops_request_payloads (
    request_id VARCHAR(128) PRIMARY KEY,
    client_request_id VARCHAR(128),

    inbound_request_headers JSONB,
    inbound_request_body TEXT,
    inbound_request_headers_truncated BOOLEAN NOT NULL DEFAULT false,
    inbound_request_body_truncated BOOLEAN NOT NULL DEFAULT false,
    inbound_request_binary_omitted BOOLEAN NOT NULL DEFAULT false,

    upstream_request_headers JSONB,
    upstream_request_body TEXT,
    upstream_request_headers_truncated BOOLEAN NOT NULL DEFAULT false,
    upstream_request_body_truncated BOOLEAN NOT NULL DEFAULT false,
    upstream_request_binary_omitted BOOLEAN NOT NULL DEFAULT false,

    upstream_response_headers JSONB,
    upstream_response_body TEXT,
    upstream_response_headers_truncated BOOLEAN NOT NULL DEFAULT false,
    upstream_response_body_truncated BOOLEAN NOT NULL DEFAULT false,
    upstream_response_binary_omitted BOOLEAN NOT NULL DEFAULT false,

    client_response_headers JSONB,
    client_response_body TEXT,
    client_response_headers_truncated BOOLEAN NOT NULL DEFAULT false,
    client_response_body_truncated BOOLEAN NOT NULL DEFAULT false,
    client_response_binary_omitted BOOLEAN NOT NULL DEFAULT false,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ops_request_payloads_client_request_id
    ON ops_request_payloads (client_request_id)
    WHERE client_request_id IS NOT NULL AND client_request_id <> '';

CREATE INDEX IF NOT EXISTS idx_ops_request_payloads_created_at
    ON ops_request_payloads (created_at DESC);

COMMENT ON TABLE ops_request_payloads IS
    'Bounded and sanitized gateway request/response snapshots. Credentials and binary bodies are never stored.';

