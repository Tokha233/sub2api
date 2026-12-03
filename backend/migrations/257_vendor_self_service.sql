-- Tenant-scoped vendor self-service controls. These tables deliberately live
-- beside the core vendor row so older code paths can continue scanning vendors
-- without being coupled to portal policy changes.
CREATE TABLE IF NOT EXISTS vendor_self_service_policies (
    vendor_id                       BIGINT PRIMARY KEY REFERENCES vendors(id) ON DELETE CASCADE,
    can_create_accounts             BOOLEAN NOT NULL DEFAULT TRUE,
    can_bulk_import                 BOOLEAN NOT NULL DEFAULT TRUE,
    can_update_credentials          BOOLEAN NOT NULL DEFAULT TRUE,
    can_reauthorize_oauth           BOOLEAN NOT NULL DEFAULT TRUE,
    can_test_accounts               BOOLEAN NOT NULL DEFAULT TRUE,
    can_pause_accounts              BOOLEAN NOT NULL DEFAULT TRUE,
    can_request_retire              BOOLEAN NOT NULL DEFAULT TRUE,
    can_manage_proxies              BOOLEAN NOT NULL DEFAULT TRUE,
    can_manage_groups               BOOLEAN NOT NULL DEFAULT TRUE,
    can_manage_policy_templates     BOOLEAN NOT NULL DEFAULT TRUE,
    can_manage_cc_templates         BOOLEAN NOT NULL DEFAULT TRUE,
    allowed_platforms               TEXT[] NOT NULL DEFAULT ARRAY[
        'anthropic', 'openai', 'gemini', 'antigravity', 'grok',
        'kimi', 'zhipu', 'deepseek', 'minimax'
    ]::TEXT[],
    allowed_account_types           TEXT[] NOT NULL DEFAULT ARRAY[
        'oauth', 'setup-token', 'apikey', 'upstream', 'bedrock', 'service_account'
    ]::TEXT[],
    max_accounts                    INTEGER NOT NULL DEFAULT 1000,
    max_proxies                     INTEGER NOT NULL DEFAULT 100,
    max_groups                      INTEGER NOT NULL DEFAULT 100,
    max_policy_templates            INTEGER NOT NULL DEFAULT 100,
    max_cc_templates                INTEGER NOT NULL DEFAULT 100,
    max_pending_accounts            INTEGER NOT NULL DEFAULT 100,
    max_concurrency_per_account     INTEGER NOT NULL DEFAULT 100,
    max_priority                    INTEGER NOT NULL DEFAULT 1000,
    max_bulk_import                 INTEGER NOT NULL DEFAULT 100,
    require_account_approval        BOOLEAN NOT NULL DEFAULT FALSE,
    created_at                      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at                      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (max_accounts >= 0),
    CHECK (max_proxies >= 0),
    CHECK (max_groups >= 0),
    CHECK (max_policy_templates >= 0),
    CHECK (max_cc_templates >= 0),
    CHECK (max_pending_accounts >= 0),
    CHECK (max_concurrency_per_account >= 1),
    CHECK (max_priority >= 0),
    CHECK (max_bulk_import >= 1)
);

-- Keep this migration forward-compatible with databases that briefly ran an
-- earlier draft of 257 before the private resource capabilities were added.
ALTER TABLE vendor_self_service_policies
    ADD COLUMN IF NOT EXISTS can_manage_groups BOOLEAN NOT NULL DEFAULT TRUE,
    ADD COLUMN IF NOT EXISTS can_manage_policy_templates BOOLEAN NOT NULL DEFAULT TRUE,
    ADD COLUMN IF NOT EXISTS can_manage_cc_templates BOOLEAN NOT NULL DEFAULT TRUE,
    ADD COLUMN IF NOT EXISTS max_proxies INTEGER NOT NULL DEFAULT 100,
    ADD COLUMN IF NOT EXISTS max_groups INTEGER NOT NULL DEFAULT 100,
    ADD COLUMN IF NOT EXISTS max_policy_templates INTEGER NOT NULL DEFAULT 100,
    ADD COLUMN IF NOT EXISTS max_cc_templates INTEGER NOT NULL DEFAULT 100;

INSERT INTO vendor_self_service_policies (vendor_id)
SELECT id FROM vendors
ON CONFLICT (vendor_id) DO NOTHING;

CREATE OR REPLACE FUNCTION enforce_vendor_account_limit()
RETURNS TRIGGER AS $$
DECLARE
    configured_limit INTEGER;
    current_count INTEGER;
BEGIN
    -- Serialize account ownership changes for one vendor across every app
    -- instance. The namespace value is fixed and the vendor id is the key.
    PERFORM pg_advisory_xact_lock(257, NEW.vendor_id::INTEGER);

    INSERT INTO vendor_self_service_policies (vendor_id)
    VALUES (NEW.vendor_id)
    ON CONFLICT (vendor_id) DO NOTHING;

    SELECT max_accounts INTO configured_limit
    FROM vendor_self_service_policies
    WHERE vendor_id = NEW.vendor_id;

    SELECT COUNT(*) INTO current_count
    FROM vendor_account_bindings bindings
    JOIN accounts account_row ON account_row.id = bindings.account_id
    WHERE bindings.vendor_id = NEW.vendor_id
      AND bindings.account_id <> NEW.account_id
      AND account_row.deleted_at IS NULL;

    IF configured_limit IS NOT NULL AND current_count >= configured_limit THEN
        RAISE EXCEPTION 'vendor account limit reached'
            USING ERRCODE = '23514';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_vendor_account_limit ON vendor_account_bindings;
CREATE TRIGGER trg_vendor_account_limit
BEFORE INSERT ON vendor_account_bindings
FOR EACH ROW EXECUTE FUNCTION enforce_vendor_account_limit();

CREATE TABLE IF NOT EXISTS vendor_account_metadata (
    account_id                      BIGINT PRIMARY KEY,
    vendor_id                       BIGINT NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
    review_status                   VARCHAR(32) NOT NULL DEFAULT 'approved',
    suspension_source               VARCHAR(32),
    last_credential_rotation_at     TIMESTAMPTZ,
    retired_at                      TIMESTAMPTZ,
    created_at                      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at                      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (review_status IN ('draft', 'pending_review', 'approved', 'rejected', 'retired')),
    CHECK (suspension_source IS NULL OR suspension_source IN ('vendor', 'admin', 'system'))
);

CREATE INDEX IF NOT EXISTS idx_vendor_account_metadata_vendor
    ON vendor_account_metadata(vendor_id, review_status, account_id);

INSERT INTO vendor_account_metadata (account_id, vendor_id, review_status)
SELECT account_id, vendor_id, 'approved'
FROM vendor_account_bindings
ON CONFLICT (account_id) DO NOTHING;

CREATE TABLE IF NOT EXISTS vendor_proxy_ownership (
    vendor_id                       BIGINT NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
    proxy_id                        BIGINT NOT NULL,
    created_at                      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (vendor_id, proxy_id),
    UNIQUE (proxy_id)
);

CREATE INDEX IF NOT EXISTS idx_vendor_proxy_ownership_vendor
    ON vendor_proxy_ownership(vendor_id, proxy_id);

CREATE TABLE IF NOT EXISTS vendor_group_ownership (
    vendor_id BIGINT NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
    group_id BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (vendor_id, group_id),
    UNIQUE (group_id)
);

CREATE TABLE IF NOT EXISTS vendor_policy_template_ownership (
    vendor_id BIGINT NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
    policy_template_id BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (vendor_id, policy_template_id),
    UNIQUE (policy_template_id)
);

CREATE TABLE IF NOT EXISTS vendor_cc_template_ownership (
    vendor_id BIGINT NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
    cc_template_id BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (vendor_id, cc_template_id),
    UNIQUE (cc_template_id)
);

CREATE OR REPLACE FUNCTION enforce_vendor_owned_resource_limit_and_isolation()
RETURNS TRIGGER AS $$
DECLARE
    configured_limit INTEGER;
    current_count INTEGER;
    resource_id BIGINT;
    binding_table TEXT;
    id_column TEXT;
    limit_column TEXT;
    bound_elsewhere BOOLEAN;
BEGIN
    -- One vendor-wide lock makes each resource ceiling exact across app
    -- instances. A resource-specific lock serializes ownership with grants.
    PERFORM pg_advisory_xact_lock(hashtextextended('vendor-resource-limit:' || NEW.vendor_id::TEXT, 0));

    INSERT INTO vendor_self_service_policies (vendor_id)
    VALUES (NEW.vendor_id)
    ON CONFLICT (vendor_id) DO NOTHING;

    IF TG_TABLE_NAME = 'vendor_proxy_ownership' THEN
        resource_id := NEW.proxy_id;
        binding_table := 'vendor_proxy_bindings';
        id_column := 'proxy_id';
        limit_column := 'max_proxies';
    ELSIF TG_TABLE_NAME = 'vendor_group_ownership' THEN
        resource_id := NEW.group_id;
        binding_table := 'vendor_group_bindings';
        id_column := 'group_id';
        limit_column := 'max_groups';
    ELSIF TG_TABLE_NAME = 'vendor_policy_template_ownership' THEN
        resource_id := NEW.policy_template_id;
        binding_table := 'vendor_policy_template_bindings';
        id_column := 'policy_template_id';
        limit_column := 'max_policy_templates';
    ELSIF TG_TABLE_NAME = 'vendor_cc_template_ownership' THEN
        resource_id := NEW.cc_template_id;
        binding_table := 'vendor_cc_template_bindings';
        id_column := 'cc_template_id';
        limit_column := 'max_cc_templates';
    END IF;

    PERFORM pg_advisory_xact_lock(hashtextextended('vendor-resource:' || TG_TABLE_NAME || ':' || resource_id::TEXT, 0));
    EXECUTE format('SELECT EXISTS(SELECT 1 FROM %I WHERE %I=$1 AND vendor_id<>$2)', binding_table, id_column)
        INTO bound_elsewhere USING resource_id, NEW.vendor_id;
    IF bound_elsewhere THEN
        RAISE EXCEPTION 'vendor-owned resource is already assigned to another vendor'
            USING ERRCODE = '23514';
    END IF;

    EXECUTE format('SELECT %I FROM vendor_self_service_policies WHERE vendor_id=$1', limit_column)
        INTO configured_limit USING NEW.vendor_id;
    EXECUTE format('SELECT COUNT(*) FROM %I WHERE vendor_id=$1', TG_TABLE_NAME)
        INTO current_count USING NEW.vendor_id;
    IF configured_limit IS NOT NULL AND current_count >= configured_limit THEN
        RAISE EXCEPTION 'vendor owned resource limit reached'
            USING ERRCODE = '23514';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_vendor_proxy_ownership_limit ON vendor_proxy_ownership;
CREATE TRIGGER trg_vendor_proxy_ownership_limit BEFORE INSERT ON vendor_proxy_ownership
FOR EACH ROW EXECUTE FUNCTION enforce_vendor_owned_resource_limit_and_isolation();

DROP TRIGGER IF EXISTS trg_vendor_group_ownership_limit ON vendor_group_ownership;
CREATE TRIGGER trg_vendor_group_ownership_limit BEFORE INSERT ON vendor_group_ownership
FOR EACH ROW EXECUTE FUNCTION enforce_vendor_owned_resource_limit_and_isolation();

DROP TRIGGER IF EXISTS trg_vendor_policy_template_ownership_limit ON vendor_policy_template_ownership;
CREATE TRIGGER trg_vendor_policy_template_ownership_limit BEFORE INSERT ON vendor_policy_template_ownership
FOR EACH ROW EXECUTE FUNCTION enforce_vendor_owned_resource_limit_and_isolation();

DROP TRIGGER IF EXISTS trg_vendor_cc_template_ownership_limit ON vendor_cc_template_ownership;
CREATE TRIGGER trg_vendor_cc_template_ownership_limit BEFORE INSERT ON vendor_cc_template_ownership
FOR EACH ROW EXECUTE FUNCTION enforce_vendor_owned_resource_limit_and_isolation();

-- An owned resource must never be granted to another vendor. This database
-- guard protects the isolation boundary even when an administrator or a
-- future code path writes the binding tables directly.
CREATE OR REPLACE FUNCTION enforce_vendor_owned_binding_isolation()
RETURNS TRIGGER AS $$
DECLARE
    owner_vendor_id BIGINT;
    resource_id BIGINT;
    ownership_table TEXT;
    id_column TEXT;
BEGIN
    IF TG_TABLE_NAME = 'vendor_proxy_bindings' THEN
        resource_id := NEW.proxy_id;
        ownership_table := 'vendor_proxy_ownership';
        id_column := 'proxy_id';
    ELSIF TG_TABLE_NAME = 'vendor_group_bindings' THEN
        resource_id := NEW.group_id;
        ownership_table := 'vendor_group_ownership';
        id_column := 'group_id';
    ELSIF TG_TABLE_NAME = 'vendor_policy_template_bindings' THEN
        resource_id := NEW.policy_template_id;
        ownership_table := 'vendor_policy_template_ownership';
        id_column := 'policy_template_id';
    ELSIF TG_TABLE_NAME = 'vendor_cc_template_bindings' THEN
        resource_id := NEW.cc_template_id;
        ownership_table := 'vendor_cc_template_ownership';
        id_column := 'cc_template_id';
    END IF;

    PERFORM pg_advisory_xact_lock(hashtextextended('vendor-resource:' || ownership_table || ':' || resource_id::TEXT, 0));
    EXECUTE format('SELECT vendor_id FROM %I WHERE %I=$1', ownership_table, id_column)
        INTO owner_vendor_id USING resource_id;

    IF owner_vendor_id IS NOT NULL AND owner_vendor_id <> NEW.vendor_id THEN
        RAISE EXCEPTION 'vendor-owned resource cannot be assigned to another vendor'
            USING ERRCODE = '23514';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_vendor_proxy_binding_owner_isolation ON vendor_proxy_bindings;
CREATE TRIGGER trg_vendor_proxy_binding_owner_isolation
BEFORE INSERT OR UPDATE ON vendor_proxy_bindings
FOR EACH ROW EXECUTE FUNCTION enforce_vendor_owned_binding_isolation();

DROP TRIGGER IF EXISTS trg_vendor_group_binding_owner_isolation ON vendor_group_bindings;
CREATE TRIGGER trg_vendor_group_binding_owner_isolation
BEFORE INSERT OR UPDATE ON vendor_group_bindings
FOR EACH ROW EXECUTE FUNCTION enforce_vendor_owned_binding_isolation();

DROP TRIGGER IF EXISTS trg_vendor_policy_template_binding_owner_isolation ON vendor_policy_template_bindings;
CREATE TRIGGER trg_vendor_policy_template_binding_owner_isolation
BEFORE INSERT OR UPDATE ON vendor_policy_template_bindings
FOR EACH ROW EXECUTE FUNCTION enforce_vendor_owned_binding_isolation();

DROP TRIGGER IF EXISTS trg_vendor_cc_template_binding_owner_isolation ON vendor_cc_template_bindings;
CREATE TRIGGER trg_vendor_cc_template_binding_owner_isolation
BEFORE INSERT OR UPDATE ON vendor_cc_template_bindings
FOR EACH ROW EXECUTE FUNCTION enforce_vendor_owned_binding_isolation();

CREATE TABLE IF NOT EXISTS vendor_audit_logs (
    id                              BIGSERIAL PRIMARY KEY,
    vendor_id                       BIGINT NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
    action                          VARCHAR(100) NOT NULL,
    resource_type                   VARCHAR(50) NOT NULL,
    resource_id                     BIGINT,
    metadata                        JSONB NOT NULL DEFAULT '{}'::JSONB,
    created_at                      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_vendor_audit_logs_vendor_created
    ON vendor_audit_logs(vendor_id, created_at DESC, id DESC);

CREATE OR REPLACE FUNCTION reject_vendor_audit_mutation()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'vendor audit logs are append-only';
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_vendor_audit_logs_append_only ON vendor_audit_logs;
CREATE TRIGGER trg_vendor_audit_logs_append_only
BEFORE UPDATE OR DELETE ON vendor_audit_logs
FOR EACH ROW EXECUTE FUNCTION reject_vendor_audit_mutation();
