-- Persist the cache-write TTL cost split when pricing data exposes it.
-- Historical rows remain NULL because their 5m/1h allocation cannot be
-- reconstructed from the legacy aggregate cache_creation_cost value.
ALTER TABLE usage_logs
    ADD COLUMN IF NOT EXISTS cache_creation_5m_cost DECIMAL(20, 10) NULL,
    ADD COLUMN IF NOT EXISTS cache_creation_1h_cost DECIMAL(20, 10) NULL;
