-- Keep upgrades that may have applied an earlier 267 revision compatible with
-- the two-success automatic recovery policy.
ALTER TABLE proxy_health
    ADD COLUMN IF NOT EXISTS consecutive_successes INT NOT NULL DEFAULT 0;

