-- persona_machines 补 ws_v2_enabled 列。
--
-- 2026-11-07 交叉验证发现的半落地缺陷：Go 侧 internal/persona 已有 Machine.WSV2Enabled 字段、
-- generate.go 一律置 true、validate.go 的 M16 把 false 判成**硬错**，但 278 建表时没有这一列、
-- ent schema 里也没有。后果：任何从 Postgres 读回来的机器都是 Go 零值 false，M16 必然失败 →
-- 校验器（四.12 [2] 说它是建号/体检/审计的唯一门）对存量机器一律拒绝。
--
-- 语义见 fingerprint.md 四.5 P1a #5：WS 上行是**按账号 opt-in**，默认关——
-- mine:config.go:2572 的 mode_router_v2_enabled 默认 false → mine:openai_account_scheduler.go:2581-2583
-- 要求 resolver 返回 WebsocketV2 → mine:openai_ws_protocol_resolver.go:102 + mine:account.go:2282-2296
-- 要求账号 extra.openai_oauth_responses_websockets_v2_enabled。这一列就是那个开关在 persona 侧的落点，
-- 建号时派生写入账号 extra（四.11 方案 c）。
--
-- 默认 true：persona 生成器一律置 true（⑧ 要求推理面纯 WSS），存量行回填成 true 与之一致。

SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '10min';

ALTER TABLE persona_machines
    ADD COLUMN IF NOT EXISTS ws_v2_enabled BOOLEAN NOT NULL DEFAULT TRUE;

COMMENT ON COLUMN persona_machines.ws_v2_enabled IS 'Whether this machine opts into WS-v2 upstream; derived into the sub2api account extra flag openai_oauth_responses_websockets_v2_enabled at account creation';
