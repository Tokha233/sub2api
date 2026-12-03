# 管理员账号创建、覆盖和归档恢复

本实验在两个独立 PostgreSQL 数据库和 Redis 实例上分别启动部署原件和恢复版。使用零网卡 Linux 虚拟机、固定的合成管理员和供应商、不可外联的占位凭据。启动环境和只读回归说明见[账号目录实验](../account-directory-lab/README.md)和[账号状态实验](../account-state-lab/README.md)。

`writes.py` 通过正式管理接口执行 65 个场景。逐项保存完整返回、随后读取、账号表字段、分组顺序、归属和历史用量行数。对请求期间生成的时间戳，先用客体时钟验证，再用同一个标记代替具体值。脚本分别记录已有账号的创建和修改时间是否变化。每种构建都需要新建实验数据库，修复前运行可追加 `--baseline` 保存差异。

并发实验使用本目录的 `concurrent_create.go`，将其加入本地客体 RPC 的 Go 包，在 `perform` 的分支中注册 `case "fixture-account-create-race": return concurrentInventoryCreate(q, r)`。客体操作员凭据沿用实验环境变量 `GUEST_FIXTURE_PASS`。八个协程等候同一开始信号，使用相同的固定请求。一个只作用于指定合成账号的数据库触发器在写入时短暂停顿，便于重现重叠写入。脚本用完即移除触发器。

从仓库根目录运行，下列路径指向本地实验产物。只读回归须在写入实验之前运行。

```sh
export PYTHONDONTWRITEBYTECODE=1
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
python3 docs/recovery/account-directory-lab/directory.py /tmp/account-directory.json
python3 docs/recovery/account-state-lab/state.py /tmp/account-state.json
python3 docs/recovery/account-state-lab/write_observations.py /tmp/prior-write.json
python3 docs/recovery/account-write-lab/writes.py /tmp/account-write.json
python3 docs/recovery/account-write-lab/ui.py \
  "$ORIGINAL_DIST" "$ORIGINAL_ELF" "$RESTORED_DIST" "$RESTORED_ELF" /tmp/account-write-ui.json
```

浏览器在同一个已有账号上两次打开新建表单，第一次关闭冲突提示，第二次点击确认覆盖。每步读取数据库，记录 POST 状态、覆盖标志和代理替换选项。脚本检查加载的本地静态资源确实存在于对应 ELF。完整 Vite 前端使用 `--native`，其表单和部署版向导布局不同。

[实测摘要](../account-write-comparison.json) · [完整对照数据](../account-write-results.json.gz) · [逐项报告](../../omnixai-version-comparison.html#account-write)
