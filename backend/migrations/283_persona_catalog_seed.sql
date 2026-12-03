-- persona 版本目录的第一批数据（P2.12 U2 判据 6；手册四.15c、四.5 ㉕）。
--
-- 🔴 **本文件由 `scripts/persona_catalog_seed.py` 生成，不要手改**：改了下次重跑就被盖掉。
-- 要加行 / 改占位日期，改那个脚本的常量表再重跑（它可重跑、两次输出逐字节相同）。
--
-- 为什么必须有这批数据：`internal/persona` 的生成器从这两张表抽 OS 版本 / 终端版本 /
-- vscode 版本，而 278 建的两张表**零行**。更硬的一条是 `checkDiversity` 的**四类**无豁免轴
-- （`<os>.os_version` / `linux.os_name`（只看发行版名）/ `vscode_version` /
-- **每个带版本终端的 `<终端>.terminal_version`**）—— 目录每轴只给一个值时，
-- 整池必然全池同值，`Generate` 重抽 64 次之后报 ErrCatalog ⟹ 建号开不了张。
-- 所以首批目录的硬下界是：**macOS ≥2 个 os_version、Linux ≥2 个发行版名、vscode ≥2 个版本、
-- 每个入表的带版本终端 ≥2 个版本**，
-- 且**全部行落在缺省抽样窗内**（`AsOf` = 目录最新 released_at，窗口 180 天）。
--
-- 来源分三类，逐行写在 `source` 列里：`corpus:` 抓包语料的 `user-agent:` 头、
-- `official:` 官方发布史 URL（`[待验]`）、`report:` 本仓实测报告。
-- `released_at` 在语料给不出发布日期时是**抽样窗内的占位值**，`source` 里标 `[待验] 占位日期`。
--
-- 只插数据、不改 schema；`ON CONFLICT DO NOTHING` ⟹ 可重复执行，也不会覆盖运维手工维护的行。

SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '10min';


INSERT INTO os_releases (os, os_name, version, released_at, weight, source) VALUES
    ('linux', 'Debian', '12.0.0', '2026-06-15 00:00:00+00:00', 1, 'corpus:ops/fingerprint/captures/realcodex_chatgpt_http_http/conn001_req01_head.txt#user-agent | [待验] 占位日期（语料无发布日期，released_at 取抽样窗内的占位值） | 真实发布 2023-06-10 https://www.debian.org/releases/bookworm/'),
    ('linux', 'Ubuntu', '24.4.0', '2026-06-20 00:00:00+00:00', 1, 'official:https://releases.ubuntu.com/ | report:ops/fingerprint/reports/2026-11-10-ny1-p25c-tls-pipeline.md（os_version 渲染成 `24.4.0` 这种三段式，口径同该报告里实测的 `Ubuntu 22.4.0`） | [待验] 版本号与日期未核（语料只有 Debian 一个发行版）'),
    ('macos', 'Mac OS', '26.4.1', '2026-07-21 00:00:00+00:00', 1, 'official:https://support.apple.com/en-us/100100 | [待验] 版本号与日期未核（语料只有 26.5.1 一版，而 macos.os_version 这一轴没有目录豁免 ⟹ 第二版是建号的硬前置）'),
    ('macos', 'Mac OS', '26.5.1', '2026-09-15 00:00:00+00:00', 1, 'corpus:ops/fingerprint/captures/classpack/rust-v0.166.0-alpha.6/cp704ebcen0_http/conn001_req01_head.txt#user-agent | [待验] 占位日期（语料无发布日期，released_at 取抽样窗内的占位值）')
ON CONFLICT (os, os_name, version) DO NOTHING;


INSERT INTO terminal_releases (terminal, version, released_at, paired_os_versions, source) VALUES
    ('iTerm.app', '3.5.0', '2026-06-10 00:00:00+00:00', NULL, 'corpus:ops/fingerprint/captures/p29c-env/envpre_b_http/conn001_req01_head.txt#user-agent | [待验] 占位日期（语料无发布日期，released_at 取抽样窗内的占位值）'),
    ('iTerm.app', '3.5.13', '2026-08-12 00:00:00+00:00', NULL, 'corpus:ops/fingerprint/captures/tui_itermver_http/conn001_req01_head.txt#user-agent | [待验] 占位日期（语料无发布日期，released_at 取抽样窗内的占位值）'),
    ('vscode', '1.105.0', '2026-09-10 00:00:00+00:00', NULL, 'official:https://code.visualstudio.com/updates | [待验] 版本号与日期未核（语料里 vscode 0 条，而每台机器都要抽 vscode_version、该轴无目录豁免）'),
    ('vscode', '1.106.0', '2026-10-08 00:00:00+00:00', NULL, 'official:https://code.visualstudio.com/updates | [待验] 版本号与日期未核（语料里 vscode 0 条，而每台机器都要抽 vscode_version、该轴无目录豁免）')
ON CONFLICT (terminal, version) DO NOTHING;

-- 语料里有、但**第一批不入表**的终端（理由见 scripts/persona_catalog_seed.py 的
-- BLOCKED_TERMINALS；取证到版本体系之后在那里解封、补第二个版本再重跑本脚本）：
--   Apple_Terminal/455.1  source=corpus:ops/fingerprint/captures/tui_appletermver_http/conn001_req01_head.txt#user-agent，语料里随 macOS 26.5.1 发布；拦住它的原因：CFBundleVersion build 体系未取证（terminal.go TODO）⟹ 凑不出第二个真实 build，而 `Apple_Terminal.terminal_version` 这一轴没有目录豁免
