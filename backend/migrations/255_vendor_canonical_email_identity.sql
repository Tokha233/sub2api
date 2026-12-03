-- Canonicalize vendor login identities and make duplicate legacy rows fail
-- closed.  A duplicate email must never silently select one vendor.
CREATE TABLE IF NOT EXISTS vendor_email_conflicts (
    id              BIGSERIAL PRIMARY KEY,
    canonical_email VARCHAR(255) NOT NULL,
    vendor_id       BIGINT NOT NULL,
    original_email  VARCHAR(255) NOT NULL,
    detected_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (canonical_email, vendor_id)
);

-- Preserve an audit trail before changing any ambiguous identity.  The
-- duplicate set is evaluated from the pre-update snapshot of vendors.
INSERT INTO vendor_email_conflicts (canonical_email, vendor_id, original_email)
SELECT LOWER(TRIM(v.email)), v.id, v.email
FROM vendors v
JOIN (
    SELECT LOWER(TRIM(email)) AS canonical_email
    FROM vendors
    GROUP BY LOWER(TRIM(email))
    HAVING COUNT(*) > 1
) duplicates ON duplicates.canonical_email = LOWER(TRIM(v.email))
ON CONFLICT (canonical_email, vendor_id) DO NOTHING;

-- Every member of an ambiguous set is suspended and gets a deterministic,
-- unique non-routable email.  This prevents either legacy password from
-- authenticating until an administrator resolves the conflict explicitly.
UPDATE vendors v
SET email = '__conflict_' || v.id::text || '@invalid.omnixai.local',
    status = 'suspended',
    password_hash = '',
    updated_at = NOW()
WHERE EXISTS (
    SELECT 1
    FROM vendor_email_conflicts c
    WHERE c.vendor_id = v.id
);

-- Non-conflicting rows are made canonical before the uniqueness constraint is
-- installed.  Future writes are additionally normalized by the service layer.
UPDATE vendors
SET email = LOWER(TRIM(email)), updated_at = NOW()
WHERE id NOT IN (SELECT vendor_id FROM vendor_email_conflicts);

CREATE UNIQUE INDEX IF NOT EXISTS vendors_canonical_email_unique
    ON vendors ((LOWER(TRIM(email))));
