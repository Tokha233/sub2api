-- 告警通知渠道
CREATE TABLE IF NOT EXISTS alert_webhook_channels (
  id           BIGSERIAL PRIMARY KEY,
  name         VARCHAR(255) NOT NULL,
  type         VARCHAR(50)  NOT NULL,   -- 'feishu' | 'dingtalk' | 'wecom' | 'custom'
  url          TEXT         NOT NULL,
  headers_json JSONB,
  enabled      BOOLEAN      NOT NULL DEFAULT true,
  created_at   TIMESTAMPTZ  NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- 告警规则
CREATE TABLE IF NOT EXISTS alert_rules (
  id            BIGSERIAL PRIMARY KEY,
  name          VARCHAR(255) NOT NULL,
  type          VARCHAR(100) NOT NULL,  -- 'account_pool_low' | 'error_rate_high' | 'concurrency_high' | 'custom'
  threshold     FLOAT        NOT NULL DEFAULT 0,
  window_secs   INT          NOT NULL DEFAULT 300,
  cooldown_secs INT          NOT NULL DEFAULT 3600,
  channel_ids   BIGINT[]     NOT NULL DEFAULT '{}',
  enabled       BOOLEAN      NOT NULL DEFAULT true,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- 投递记录
CREATE TABLE IF NOT EXISTS alert_delivery_logs (
  id            BIGSERIAL PRIMARY KEY,
  rule_id       BIGINT,
  channel_id    BIGINT       NOT NULL,
  payload_json  JSONB,
  status        VARCHAR(50)  NOT NULL, -- 'success' | 'failed' | 'timeout'
  http_status   INT,
  response_body TEXT,
  elapsed_ms    INT,
  error_msg     TEXT,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_alert_delivery_logs_channel ON alert_delivery_logs(channel_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_alert_delivery_logs_rule    ON alert_delivery_logs(rule_id,    created_at DESC);
