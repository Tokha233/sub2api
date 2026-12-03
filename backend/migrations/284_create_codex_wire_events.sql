-- P2.12 U1：codex-wire 六族告警的**事件面**（面板可读，不再只在容器日志里）
--
-- 为什么**不复用** `ops_alert_events`（U1 任务书「先做一个判断」，四.16「几个真相源」那把尺子）：
--  ① 那张表的语义是「规则阈值触发的告警生命周期」（`rule_id` / `severity` / `status`
--     firing→resolved / `metric_value` / `threshold_value`），而本族是**点事件**（发生即一行、
--     没有 resolved 这一半、没有阈值）；
--  ② 它的 TTL 已经被 `OpsCleanupService` 按运维可配的 `ErrorLogRetentionDays` 管着
--     （`ops_cleanup_service.go` 的表清单里就有它）⟹ 复用就是**两个 TTL 主人**，本单元
--     那条「只删 >30 天」的判据会被运维把保留天数调到 7 时静默推翻；
--  ③ 读面是**游标**分页（`fired_at` + `id`，既有 ops 面板在用），而本单元要的是
--     `?family=&page=` 的页式分页 + 族筛选 ⟹ 改它的契约会动既有面板。
-- ⟹ 新表，列就是本单元定义的那一套（族 / 账号或空 / 机器或空 / reason / detail）。
--
-- 🔴 零凭据：`detail` 只存 reason / 计数 / 版本 / `input[N].type` 这类形态量，
-- **不存请求体、不存任何头**（写入侧 `internal/service/codex_wire_events.go` 有锁）。

SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '10min';

CREATE TABLE IF NOT EXISTS codex_wire_events (
    id         BIGSERIAL PRIMARY KEY,

    -- family：六族之一（setting_invalid / constraint_violation /
    -- awaiting_machine_identity / watermark_domain_lag / raw_body_mismatch /
    -- shape_rejected_upstream）。取值域在服务层（CodexWireEventFamilies）。
    family     VARCHAR(48) NOT NULL,

    -- account_id / machine_id：有就落，没有就 NULL（设置层那两族恒 NULL）。
    -- 刻意**不加外键**：与 ops_* 同口径（减少写放大与锁），账号被删之后事件照旧可读。
    account_id BIGINT,
    machine_id BIGINT,

    -- reason：族内的子因（形态族的三个子族 reasoning / instructions / call_id 就落这里）。
    reason     VARCHAR(64) NOT NULL,

    detail     JSONB,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 列表页（按族筛选 + 倒序分页）与 TTL 清理各一条。
CREATE INDEX IF NOT EXISTS idx_codex_wire_events_created_at
    ON codex_wire_events (created_at DESC, id DESC);

CREATE INDEX IF NOT EXISTS idx_codex_wire_events_family_created_at
    ON codex_wire_events (family, created_at DESC, id DESC);
