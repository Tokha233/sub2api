-- Reference-compatible CC disguise template metadata.
ALTER TABLE cc_disguise_templates
    ADD COLUMN IF NOT EXISTS tls_profile_id BIGINT NULL;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'cc_disguise_templates_tls_profile_id_fkey'
    ) THEN
        ALTER TABLE cc_disguise_templates
            ADD CONSTRAINT cc_disguise_templates_tls_profile_id_fkey
            FOREIGN KEY (tls_profile_id)
            REFERENCES tls_fingerprint_profiles(id)
            ON DELETE SET NULL;
    END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_cc_disguise_templates_tls_profile_id
    ON cc_disguise_templates(tls_profile_id)
    WHERE tls_profile_id IS NOT NULL;
