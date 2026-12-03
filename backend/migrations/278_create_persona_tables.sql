-- persona 模型（fingerprint.md 四.5 ⑪ ⑲ ⑳ ㉔ ㉕、四.11 方案 c）：
-- persona 表是真相源，建号时一次性派生写入 accounts 现有字段，热路径读点不动。
-- 两层：persona_accounts（账号级：上游账号、时区、出口）+ persona_machines（机器级：每账号恰好 5 台）。
-- terminal_releases / os_releases：真实发布版本表，手工维护，机器出生时近期加权抽样。
-- 不使用软删除：退场行永久保留，install_id 全池唯一、永不复用。

SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '10min';

CREATE TABLE IF NOT EXISTS persona_accounts (
    id                 BIGSERIAL    PRIMARY KEY,
    chatgpt_account_id VARCHAR(128),
    timezone           VARCHAR(64)  NOT NULL DEFAULT 'America/New_York',
    proxy_id           BIGINT,
    status             VARCHAR(20)  NOT NULL DEFAULT 'reserved',
    notes              TEXT,
    created_at         TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at         TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS personaaccount_chatgpt_account_id ON persona_accounts (chatgpt_account_id);
CREATE INDEX IF NOT EXISTS personaaccount_proxy_id ON persona_accounts (proxy_id);
CREATE INDEX IF NOT EXISTS personaaccount_status ON persona_accounts (status);

COMMENT ON TABLE persona_accounts IS 'Account-level persona: upstream account, region timezone, egress proxy shared by its 5 machines';
COMMENT ON COLUMN persona_accounts.timezone IS 'Region timezone, pool-wide America/New_York';
COMMENT ON COLUMN persona_accounts.status IS 'reserved | active | retired (never recycled)';

CREATE TABLE IF NOT EXISTS persona_machines (
    id                 BIGSERIAL    PRIMARY KEY,
    persona_account_id BIGINT       NOT NULL
        CONSTRAINT persona_machines_persona_accounts_machines REFERENCES persona_accounts (id) ON DELETE NO ACTION,
    slot               BIGINT       NOT NULL CHECK (slot BETWEEN 1 AND 5),
    os                 VARCHAR(16)  NOT NULL,
    os_name            VARCHAR(64)  NOT NULL,
    os_version         VARCHAR(64)  NOT NULL,
    arch               VARCHAR(32)  NOT NULL,
    terminal_program   VARCHAR(64)  NOT NULL,
    terminal_version   VARCHAR(64),
    vscode_version     VARCHAR(32)  NOT NULL,
    install_id         VARCHAR(36)  NOT NULL,
    version_watermark  VARCHAR(32),
    concurrency        BIGINT       NOT NULL DEFAULT 2 CHECK (concurrency BETWEEN 1 AND 3),
    login_state        VARCHAR(16)  NOT NULL DEFAULT 'pending',
    logged_in_at       TIMESTAMPTZ,
    account_id         BIGINT,
    tls_profile_id     BIGINT,
    created_at         TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at         TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS personamachine_persona_account_id_slot ON persona_machines (persona_account_id, slot);
CREATE UNIQUE INDEX IF NOT EXISTS personamachine_install_id ON persona_machines (install_id);
CREATE UNIQUE INDEX IF NOT EXISTS personamachine_account_id ON persona_machines (account_id);
CREATE INDEX IF NOT EXISTS personamachine_os_login_state ON persona_machines (os, login_state);

COMMENT ON TABLE persona_machines IS 'Machine-level persona: exactly 5 per persona account, generated once at account creation';
COMMENT ON COLUMN persona_machines.install_id IS 'codex installation_id (UUIDv4), unique pool-wide, never reused';
COMMENT ON COLUMN persona_machines.version_watermark IS 'Highest codex version ever claimed upstream by this machine; only increases';
COMMENT ON COLUMN persona_machines.login_state IS 'pending (not schedulable) | logged_in; each machine holds its own device-flow token chain';
COMMENT ON COLUMN persona_machines.account_id IS 'accounts.id carrying this machine''s token chain';

CREATE TABLE IF NOT EXISTS terminal_releases (
    id                 BIGSERIAL    PRIMARY KEY,
    terminal           VARCHAR(64)  NOT NULL,
    version            VARCHAR(64)  NOT NULL,
    released_at        TIMESTAMPTZ  NOT NULL,
    paired_os_versions JSONB,
    source             TEXT,
    created_at         TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at         TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS terminalrelease_terminal_version ON terminal_releases (terminal, version);
CREATE INDEX IF NOT EXISTS terminalrelease_terminal_released_at ON terminal_releases (terminal, released_at);

COMMENT ON TABLE terminal_releases IS 'Hand-maintained real terminal releases; machine terminal/vscode versions are sampled from it';
COMMENT ON COLUMN terminal_releases.paired_os_versions IS 'Apple_Terminal only: macOS versions this build ships with';

CREATE TABLE IF NOT EXISTS os_releases (
    id          BIGSERIAL    PRIMARY KEY,
    os          VARCHAR(16)  NOT NULL,
    os_name     VARCHAR(64)  NOT NULL,
    version     VARCHAR(64)  NOT NULL,
    released_at TIMESTAMPTZ  NOT NULL,
    weight      DOUBLE PRECISION NOT NULL DEFAULT 1,
    source      TEXT,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS osrelease_os_os_name_version ON os_releases (os, os_name, version);

COMMENT ON TABLE os_releases IS 'Hand-maintained real OS releases (UA os_type/version strings); machine os_version is sampled from it';
