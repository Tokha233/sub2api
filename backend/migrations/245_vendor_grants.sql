-- Administrator-controlled grants used by the vendor management panel.
CREATE TABLE IF NOT EXISTS vendor_policy_template_bindings (
    vendor_id BIGINT NOT NULL,
    policy_template_id BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (vendor_id, policy_template_id)
);

CREATE TABLE IF NOT EXISTS vendor_cc_template_bindings (
    vendor_id BIGINT NOT NULL,
    cc_template_id BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (vendor_id, cc_template_id)
);

CREATE TABLE IF NOT EXISTS vendor_group_bindings (
    vendor_id BIGINT NOT NULL,
    group_id BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (vendor_id, group_id)
);

CREATE INDEX IF NOT EXISTS idx_vendor_policy_template_bindings_vendor
    ON vendor_policy_template_bindings(vendor_id);
CREATE INDEX IF NOT EXISTS idx_vendor_cc_template_bindings_vendor
    ON vendor_cc_template_bindings(vendor_id);
CREATE INDEX IF NOT EXISTS idx_vendor_group_bindings_vendor
    ON vendor_group_bindings(vendor_id);

UPDATE vendors SET status = 'suspended' WHERE status = 'inactive';
