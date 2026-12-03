-- P2.12 U5：类包捆包（class bundle）的持久化 —— 面板上传一份由**同一个生成器**产出的
-- 类表捆包，服务端校验、落库、激活，本副本下一发合成腿就用新表。
--
-- 为什么**新建一张表**而不是塞 `settings`：
--  ① 载荷是 5 MB 级的 tar.gz（`bundle_gen.json` 568 KB + `assets/**` 4.7 MB），而 `settings`
--     的语义是「一行一个标量配置」—— 把二进制塞进它会让既有的 `GetMultiple(keys)` 批量读
--     （codex-wire 六键那一族每 60 s 一次）顺带把几 MB 拖回来；
--  ② 这里要「至多一行 active」这个**唯一性约束**，而 `settings` 上表达不了；
--  ③ 上传历史要能按 `inputs_digest` 去重（409）与按人 / 时间审计，那是三列而不是一行。
--
-- 🔴 **副本间传播不走本表**：另一个副本不会去轮询这张表的 `active` 列，而是读设置层那一个
-- 键 `codex_wire_class_bundle_active_id`（独立加载器 + 独立缓存，TTL 与六键同值 60 s）
-- ⟹ 收敛上界 = 该 TTL。本表是**内容**的家，设置层键是**选择**的家（裁决 F）。
--
-- 🔴 零凭据：`bundle` 是生成器产物（类包字节），`summary` 只有类数 / 版本列表 / digest 短串。
-- 既不含请求体，也不含任何账号、token、代理信息。

SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '10min';

CREATE TABLE IF NOT EXISTS codex_class_bundles (
    id            BIGSERIAL PRIMARY KEY,

    -- inputs_digest：`sha256(index.json#/inputs)`，64 位小写 hex。
    -- 它是这份捆包的**身份**（= `digests_gen.go` 的 `IndexInputsDigest` 同一个定义）。
    -- 🔴 **不与任何「期望值」比**（裁决 C）：没有期望值。对账由运维看面板上的这一格
    -- 与 `classpack_check.py` 的输出对照。重复上传同一个 digest ⟹ 409。
    inputs_digest VARCHAR(64) NOT NULL,

    -- generator：捆包自述（`bundle_gen.json#/_generated`，含生成器路径与 inputs 前 12）。
    generator     TEXT        NOT NULL,

    -- uploaded_by：操作者 user id。刻意**不加外键**（同 codex_wire_events 的口径：
    -- 减少写放大，用户被删之后上传历史照旧可读）。
    uploaded_by   BIGINT,
    uploaded_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- size_bytes：tar.gz 原件的字节数（列表页显示，不参与任何判定）。
    size_bytes    BIGINT      NOT NULL,

    -- bundle：tar.gz **原件**。存原件而不是解开后的 JSON + 文件表，理由两条：
    --  ① 重放：任何时候都能把这份字节原样交给 `codexshape.Load` 再走一遍全部校验
    --     （「库里这行到底是什么」不需要信任任何中间加工）；
    --  ② 对账：运维手上那份 tar.gz 与库里这行可以逐字节比。
    bundle        BYTEA       NOT NULL,

    -- summary：列表页免解包用的摘要（shape / ctx 类数、built 版本列表、pack digest 短串、
    -- 相对内嵌基线的 built 增减两张列表）。它是**派生量**：真相在 `bundle` 里。
    summary       JSONB       NOT NULL DEFAULT '{}'::jsonb,

    -- active：本实例族当前激活的那一份。**至多一行 true**（下面的部分唯一索引）。
    active        BOOLEAN     NOT NULL DEFAULT FALSE
);

-- 同一个 digest 只许有一行（重复上传 409 的依据；判据 5）。
CREATE UNIQUE INDEX IF NOT EXISTS uq_codex_class_bundles_inputs_digest
    ON codex_class_bundles (inputs_digest);

-- 🔴 **至多一行 active**：部分唯一索引是「二选一时不可能两个都亮」的唯一机器形
-- （应用层 `UPDATE … SET active=false` 再 `SET active=true` 中间崩一半时，这条索引让
-- 「两行 active」在库层就写不进去 —— 那种库状态下激活哪一份取决于 `ORDER BY`，而那正是
-- 「发哪一代字节」这件事最不能含糊的地方）。
CREATE UNIQUE INDEX IF NOT EXISTS uq_codex_class_bundles_active
    ON codex_class_bundles (active) WHERE active;

-- 列表页（倒序分页）。
CREATE INDEX IF NOT EXISTS idx_codex_class_bundles_uploaded_at
    ON codex_class_bundles (uploaded_at DESC, id DESC);
