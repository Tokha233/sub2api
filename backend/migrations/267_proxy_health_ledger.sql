-- Durable proxy health ledger.
-- Keep administrator intent in proxies.status and automatic quarantine state in
-- this table so a failed probe never silently re-enables a manually disabled
-- proxy. The table is intentionally separate from the Ent-generated proxies
-- model; this migration is safe for existing installations and multi-instance
-- deployments.
CREATE TABLE IF NOT EXISTS proxy_health (
    proxy_id              BIGINT PRIMARY KEY REFERENCES proxies(id) ON DELETE CASCADE,
    health_status         VARCHAR(20) NOT NULL DEFAULT 'healthy',
    health_reason         VARCHAR(160) NOT NULL DEFAULT '',
    consecutive_failures  INT NOT NULL DEFAULT 0,
    last_failure_at       TIMESTAMPTZ,
    last_success_at       TIMESTAMPTZ,
    last_probe_at         TIMESTAMPTZ,
    next_probe_at         TIMESTAMPTZ,
    frozen_at             TIMESTAMPTZ,
    freeze_source         VARCHAR(20) NOT NULL DEFAULT '',
    created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT proxy_health_status_check
        CHECK (health_status IN ('unknown', 'healthy', 'degraded', 'frozen')),
    CONSTRAINT proxy_health_freeze_source_check
        CHECK (freeze_source IN ('', 'auto', 'manual'))
);

CREATE INDEX IF NOT EXISTS idx_proxy_health_status
    ON proxy_health (health_status);
CREATE INDEX IF NOT EXISTS idx_proxy_health_next_probe
    ON proxy_health (next_probe_at)
    WHERE health_status = 'frozen' OR next_probe_at IS NOT NULL;

-- Existing proxies are healthy until the first durable probe result says
-- otherwise. This also makes list hydration deterministic after an upgrade.
INSERT INTO proxy_health (proxy_id, health_status)
SELECT id, 'healthy'
FROM proxies
WHERE deleted_at IS NULL
ON CONFLICT (proxy_id) DO NOTHING;
