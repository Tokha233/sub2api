-- P2.12 U5.1：类包捆包的**身份**从「上传者自报的 inputs_digest」换成**服务端现算的内容摘要**。
--
-- 为什么另开一个迁移而不是改 285：285 已经在 ny1 生效。运行器按 checksum 判「已跑过的文件
-- 字节变了」⟹ 改它（连注释都算）会让跑过它的实例启动即死（2026-11-19 W3+W4 窗实测，284
-- 那次就是这么炸的）。锁在 `TestAppliedMigrationFilesAreFrozen`。
--
-- 它改了什么：
--  ① 加一列 `content_digest`（可空）—— `sha256( json.Marshal(Tables，inputs_digest 置空)
--     ‖ 按资产路径升序逐个 path‖0x00‖bytes )`，真相源是 `(*Tables).ContentDigest()`；
--  ② 身份索引改挂在它上面，而且是**部分**唯一索引（`WHERE content_digest IS NOT NULL`）——
--     旧行在启动期回填，回填不成功的留 NULL，而 NULL 不该互相撞（它表达的是「还没算出来」，
--     不是「内容相同」）；
--  ③ **drop** 285 那个 `uq_codex_class_bundles_inputs_digest`。它必须去掉，不是顺手清理：
--     留着它，「不同内容、同一个自报 digest」的两份捆包仍然会被库层拒（409），而那正是
--     U5.1 要翻过来的那半 —— 声明值从此不是身份，不许再用它挡任何东西。
--
-- 🔴 `inputs_digest` 列**保留**（仍 NOT NULL）：它降级为 provenance（列表页那一列 + 卡上
-- 「声明指纹」），答「上传者说这是哪一批包 + 哪一版区间表」。不删列的另一层理由：删列要改
-- 285 的语义、而 285 已生效；并且上传历史里那一格是真实发生过的声明，审计要看得见。

SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '10min';

ALTER TABLE codex_class_bundles
    ADD COLUMN IF NOT EXISTS content_digest VARCHAR(64);

-- 身份 / 去重键：同内容只许一行（重复上传 409 的新依据）。NULL 不参与（见上面 ②）。
CREATE UNIQUE INDEX IF NOT EXISTS uq_codex_class_bundles_content_digest
    ON codex_class_bundles (content_digest) WHERE content_digest IS NOT NULL;

-- 声明值不再是身份 ⟹ 它那个唯一索引必须去掉。
DROP INDEX IF EXISTS uq_codex_class_bundles_inputs_digest;
