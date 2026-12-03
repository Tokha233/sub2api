-- 流水账加固（二轮审阅 F5/F6/F10/F9）。迁移 279 的「install_id 永不复用」有三个洞，
-- 都不是逻辑写错，而是守卫覆盖面比它自己的注释声称的小：
--
--   F5 `TRUNCATE persona_machines` **一个触发器都不触发**（它既不是 DELETE 也不是 UPDATE，
--      而 279 只建了 FOR EACH ROW 的行级触发器）。于是清表这条最常用的「清库重灌」路径
--      会静悄悄地把机器行抹掉、流水账原样留着——这一半是对的（id 确实用过），
--      但 `TRUNCATE persona_install_ids` 同样一个触发器都不触发，**那是把台账本身抹掉**，
--      「永不复用」就此失效且无声无息。
--   F6 认领触发器只挂 AFTER INSERT，所以 `UPDATE persona_machines SET install_id = …`
--      两个方向都能溜过去：改成一个**没用过**的 id 不进台账（将来可被复用），
--      改成一个**别人用过**的 id 也不报错（直接实现了复用）。
--   F10 `persona_install_ids` 的表注释声称 rows are never deleted **or updated**，
--      而守卫只钉住 install_id 一列：persona_machine_id / first_seen_at 都能随手改掉，
--      「这个 id 最早是谁、什么时候认领的」这条审计线因此不可信。
--
-- 为什么不改 279：迁移一旦应用就带 checksum 校验（migrations.go 的注释明写「不应修改已有的
-- 迁移文件」），279 可能已经跑过。所以全部修在这一支，且全部写成可重复执行的形态。

SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '10min';

-- ── F6：认领改成 INSERT 与 UPDATE OF install_id 都触发 ────────────────────────
--
-- 函数体加 TG_OP 分支：UPDATE 时若 install_id 没变就什么都不做（改 login_state / 水位
-- 这类正常更新每行都会进来一次，不能让它们去撞主键）；变了就按新 id 认领一次。
-- 旧 id 的台账行**保留**——那正是「用过就永远占着」的语义。
CREATE OR REPLACE FUNCTION persona_install_ids_claim() RETURNS trigger AS $$
BEGIN
    IF TG_OP = 'UPDATE' AND NEW.install_id IS NOT DISTINCT FROM OLD.install_id THEN
        RETURN NEW;
    END IF;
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
    AFTER INSERT OR UPDATE OF install_id ON persona_machines
    FOR EACH ROW EXECUTE FUNCTION persona_install_ids_claim();

-- ── F10：只增流水账的守卫覆盖到全部定型列 ────────────────────────────────────
--
-- 可改的只有 notes（它本来就是给人写备注的）。persona_machine_id 与 first_seen_at
-- 是「谁最早认领、何时认领」这条审计线本身，钉住它们表注释才算实话。
CREATE OR REPLACE FUNCTION persona_install_ids_append_only() RETURNS trigger AS $$
BEGIN
    IF TG_OP = 'TRUNCATE' THEN
        RAISE EXCEPTION 'persona_install_ids 是只增流水账，不允许 TRUNCATE（清掉它等于让 install_id 可以被复用）';
    END IF;
    IF TG_OP = 'DELETE' THEN
        RAISE EXCEPTION 'persona_install_ids 是只增流水账，不允许删除（install_id=%）', OLD.install_id;
    END IF;
    IF NEW.install_id IS DISTINCT FROM OLD.install_id THEN
        RAISE EXCEPTION 'persona_install_ids.install_id 不可修改（% → %）', OLD.install_id, NEW.install_id;
    END IF;
    IF NEW.persona_machine_id IS DISTINCT FROM OLD.persona_machine_id THEN
        RAISE EXCEPTION 'persona_install_ids.persona_machine_id 不可修改（% → %，它是「谁最早认领这个 id」的审计线）',
            OLD.persona_machine_id, NEW.persona_machine_id;
    END IF;
    IF NEW.first_seen_at IS DISTINCT FROM OLD.first_seen_at THEN
        RAISE EXCEPTION 'persona_install_ids.first_seen_at 不可修改（% → %）', OLD.first_seen_at, NEW.first_seen_at;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS persona_install_ids_no_delete ON persona_install_ids;
CREATE TRIGGER persona_install_ids_no_delete
    BEFORE DELETE OR UPDATE ON persona_install_ids
    FOR EACH ROW EXECUTE FUNCTION persona_install_ids_append_only();

-- ── F5：TRUNCATE 也要被挡住（语句级触发器，行级的根本不会被调用）────────────
DROP TRIGGER IF EXISTS persona_install_ids_no_truncate ON persona_install_ids;
CREATE TRIGGER persona_install_ids_no_truncate
    BEFORE TRUNCATE ON persona_install_ids
    FOR EACH STATEMENT EXECUTE FUNCTION persona_install_ids_append_only();

-- persona_machines 侧的 TRUNCATE：**明确不挡**，但要讲清后果。
-- 挡不住复用的那一半在 persona_install_ids 上（上面已挡）；清掉 persona_machines 本身
-- 并不让任何 id 可以复用（台账还在），只是把机器行删了——那是开发环境重灌的正常动作，
-- 代价已经写在 279 的注释里：重灌必须换一批新 install_id。
-- 所以这里只登记一条**已接受的绕过**，不加触发器：
--   `TRUNCATE persona_machines` 之后再插入同一批 install_id 会被台账挡住（符合预期）；
--   想真的重来只能换 id，或以表属主身份临时禁用认领触发器。
COMMENT ON TRIGGER persona_machines_claim_install_id ON persona_machines IS
    'Claims install_id into the append-only ledger on INSERT and on UPDATE OF install_id. Does NOT fire on TRUNCATE persona_machines (accepted bypass: truncating the machines table deletes rows but cannot make an id reusable, since the ledger survives)';

-- ── 表注释改成实话，并把运维注意事项写进去（F10 + F9）────────────────────────
COMMENT ON TABLE persona_install_ids IS
    'Append-only ledger of every codex install_id ever issued. Guarded by triggers: rows cannot be deleted, truncated, or updated except for the notes column; install_id, persona_machine_id and first_seen_at are pinned. An id can therefore never be reused even after its persona_machines row is hard-deleted. '
    'OPERATIONAL CAVEATS: (1) a partial COPY or `pg_restore -t persona_machines` into a database that already holds ledger rows ABORTS on the first row whose install_id is already claimed - restore both tables together, or restore into an empty database; '
    '(2) `pg_restore --disable-triggers` and `ALTER TABLE ... DISABLE TRIGGER` both require ownership of the table (superuser or table owner), so an unprivileged restore role cannot bypass these guards - grant ownership deliberately or expect the restore to fail; '
    '(3) TRUNCATE persona_machines fires no trigger and is an accepted bypass (see the trigger comment there): it removes machine rows but leaves the ledger, so the same ids stay permanently claimed and a dev-environment reload must mint fresh ids; '
    '(4) replication: these are row-level/statement-level triggers, so they run on the primary only - logical-replication subscribers do not enforce them unless the triggers are set to ALWAYS/REPLICA.';
COMMENT ON COLUMN persona_install_ids.notes IS 'Free-form note; the ONLY column on this table that may be updated';
