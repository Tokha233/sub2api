-- install_id 非复用的落地（fingerprint.md 四.3：`install_id` 每个安装一个、建号时生成一次）。
--
-- 迁移 278 的注释声称「install_id 全池唯一、永不复用」，但 278 本身并不保证非复用：
--   - persona_machines 上的唯一索引只约束**活着的行**，硬删一行之后同一个 id 可以再插进来；
--   - internal/persona 的 Validate 只看调用方传进去的那批账号，看不见历史；
--   - 278 也没有软删除/退场状态，没有任何地方记得「这个 id 用过」。
-- 一个被复用的 install_id 对上游是「同一台电脑换了账号/凭据」，是比分布偏差更硬的关联证据，
-- 所以这里补上最便宜的诚实实现：**一张只增不改的流水账 + 两个触发器**。
-- 选它而不是给 persona_machines 加 status 软删除：软删除要改所有读点、还得靠人记得不去硬删；
-- 流水账把约束放在 DB 里，Go 侧（含尚未写的 repository）一行代码都不用配合，也动不了热路径。
--
-- 代价（明写）：开发环境清库重灌 persona_machines 时，同一批 install_id 会被流水账挡住。
-- 这正是「永不复用」的语义本身；真要重灌，只能以表属主身份临时
-- `ALTER TABLE persona_machines DISABLE TRIGGER persona_machines_claim_install_id`，
-- 或者换一批新的 install_id（生产上永远用后者）。

SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '10min';

CREATE TABLE IF NOT EXISTS persona_install_ids (
    install_id         VARCHAR(36)  PRIMARY KEY,
    persona_machine_id BIGINT,
    first_seen_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    notes              TEXT
);

COMMENT ON TABLE persona_install_ids IS 'Append-only ledger of every codex install_id ever issued; rows are never deleted or updated, so an id can never be reused even after its persona_machines row is hard-deleted';
COMMENT ON COLUMN persona_install_ids.persona_machine_id IS 'The persona_machines row that first claimed this id; kept even if that row is deleted';

-- 回填 278 之后已经存在的行（通常为空；重复执行安全）
INSERT INTO persona_install_ids (install_id, persona_machine_id, first_seen_at, notes)
SELECT install_id, id, created_at, 'backfilled by migration 279'
FROM persona_machines
ON CONFLICT (install_id) DO NOTHING;

-- 登记：persona_machines 每插入一行就在流水账里占住这个 id；id 曾被用过则主键冲突 → 插入失败。
CREATE OR REPLACE FUNCTION persona_install_ids_claim() RETURNS trigger AS $$
BEGIN
    INSERT INTO persona_install_ids (install_id, persona_machine_id)
    VALUES (NEW.install_id, NEW.id);
    RETURN NEW;
EXCEPTION WHEN unique_violation THEN
    RAISE EXCEPTION 'install_id % 已被使用过，不能复用（persona_install_ids 流水账）', NEW.install_id
        USING ERRCODE = 'unique_violation';
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS persona_machines_claim_install_id ON persona_machines;
CREATE TRIGGER persona_machines_claim_install_id
    AFTER INSERT ON persona_machines
    FOR EACH ROW EXECUTE FUNCTION persona_install_ids_claim();

-- 只增不改：流水账行不许删、不许改 install_id（改 notes 不算，故 UPDATE 只拦 install_id 变更）。
CREATE OR REPLACE FUNCTION persona_install_ids_append_only() RETURNS trigger AS $$
BEGIN
    IF TG_OP = 'DELETE' THEN
        RAISE EXCEPTION 'persona_install_ids 是只增流水账，不允许删除（install_id=%）', OLD.install_id;
    END IF;
    IF NEW.install_id IS DISTINCT FROM OLD.install_id THEN
        RAISE EXCEPTION 'persona_install_ids.install_id 不可修改（% → %）', OLD.install_id, NEW.install_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS persona_install_ids_no_delete ON persona_install_ids;
CREATE TRIGGER persona_install_ids_no_delete
    BEFORE DELETE OR UPDATE ON persona_install_ids
    FOR EACH ROW EXECUTE FUNCTION persona_install_ids_append_only();

-- persona_machines.install_id 的列注释改成实话：唯一性由流水账保证，不是靠活行唯一索引。
COMMENT ON COLUMN persona_machines.install_id IS 'codex installation_id (UUIDv4); non-reuse is enforced by the persona_install_ids append-only ledger, not by this table''s unique index (which only constrains live rows)';
