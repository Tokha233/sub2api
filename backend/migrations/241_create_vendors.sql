CREATE TABLE IF NOT EXISTS vendors (
    id            BIGSERIAL PRIMARY KEY,
    username      VARCHAR(255) NOT NULL UNIQUE,
    email         VARCHAR(255) NOT NULL DEFAULT '',
    status        VARCHAR(50)  NOT NULL DEFAULT 'active',
    password_hash TEXT         NOT NULL DEFAULT '',
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS vendor_account_bindings (
    vendor_id  BIGINT NOT NULL,
    account_id BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (vendor_id, account_id)
);

CREATE TABLE IF NOT EXISTS vendor_proxy_bindings (
    vendor_id  BIGINT NOT NULL,
    proxy_id   BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (vendor_id, proxy_id)
);

CREATE INDEX IF NOT EXISTS idx_vendor_account_bindings_vendor ON vendor_account_bindings(vendor_id);
CREATE INDEX IF NOT EXISTS idx_vendor_proxy_bindings_vendor ON vendor_proxy_bindings(vendor_id);
