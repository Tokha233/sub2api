-- SK 上号队列
CREATE TABLE IF NOT EXISTS onboarding_queue_items (
  id               BIGSERIAL PRIMARY KEY,
  session_key      TEXT NOT NULL UNIQUE,
  status           VARCHAR(50) NOT NULL DEFAULT 'pending',
  rule_id          BIGINT,
  proxy_id         BIGINT,
  account_id       BIGINT,
  fail_reason      TEXT,
  attempts         INT NOT NULL DEFAULT 0,
  last_attempt_at  TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_onboarding_queue_status ON onboarding_queue_items(status, created_at);
CREATE INDEX IF NOT EXISTS idx_onboarding_queue_rule   ON onboarding_queue_items(rule_id);

-- 自动上号规则
CREATE TABLE IF NOT EXISTS onboarding_rules (
  id                  BIGSERIAL PRIMARY KEY,
  name                VARCHAR(255) NOT NULL,
  enabled             BOOLEAN NOT NULL DEFAULT false,
  check_interval_secs INT NOT NULL DEFAULT 15,
  trigger_type        VARCHAR(50) NOT NULL DEFAULT 'available_accounts',
  trigger_threshold   FLOAT NOT NULL DEFAULT 10,
  trigger_operator    VARCHAR(10) NOT NULL DEFAULT 'lt',
  action_count        INT NOT NULL DEFAULT 1,
  action_proxy_mode   VARCHAR(50) NOT NULL DEFAULT 'auto',
  action_proxy_id     BIGINT,
  action_template_id  BIGINT,
  action_group_id     BIGINT,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 上号日志
CREATE TABLE IF NOT EXISTS onboarding_logs (
  id                  BIGSERIAL PRIMARY KEY,
  rule_id             BIGINT,
  queue_item_id       BIGINT,
  session_key_prefix  VARCHAR(20),
  status              VARCHAR(50) NOT NULL,
  detail              TEXT,
  account_id          BIGINT,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_onboarding_logs_created ON onboarding_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_onboarding_logs_rule    ON onboarding_logs(rule_id, created_at DESC);
