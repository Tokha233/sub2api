-- Extend TLS fingerprint profiles with administrator metadata.
-- This is additive so existing installations created from migration 080 can
-- upgrade without rebuilding the table.
ALTER TABLE tls_fingerprint_profiles
    ADD COLUMN IF NOT EXISTS is_builtin BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE tls_fingerprint_profiles
    ADD COLUMN IF NOT EXISTS is_default BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE tls_fingerprint_profiles
    ADD COLUMN IF NOT EXISTS ja3 VARCHAR(32) NOT NULL DEFAULT '';

-- Older/manual installs may already contain more than one default marker.
-- Keep the lowest id and clear the rest before adding the unique partial index.
WITH retained AS (
    SELECT MIN(id) AS id
    FROM tls_fingerprint_profiles
    WHERE is_default = TRUE
)
UPDATE tls_fingerprint_profiles
SET is_default = FALSE
WHERE is_default = TRUE
  AND id NOT IN (SELECT id FROM retained);

CREATE UNIQUE INDEX IF NOT EXISTS tls_fingerprint_profiles_single_default
    ON tls_fingerprint_profiles (is_default)
    WHERE is_default = TRUE;

CREATE INDEX IF NOT EXISTS tls_fingerprint_profiles_builtin_idx
    ON tls_fingerprint_profiles (is_builtin);
