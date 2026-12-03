-- Explicit authorization to an existing consumer account. Deleting this
-- relationship never deletes or changes users, balances, API keys or usage.
-- Deleting either parent account removes only its authorization relationship.
CREATE TABLE IF NOT EXISTS vendor_consumer_bindings (
    vendor_id BIGINT PRIMARY KEY REFERENCES vendors(id) ON DELETE CASCADE,
    user_id BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    user_token_version BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (vendor_id > 0),
    CHECK (user_id > 0),
    CHECK (user_token_version >= 0)
);
