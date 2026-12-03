# 管理员账号状态与详情

在同一台零网卡 Linux 虚拟机中分别启动部署原件和恢复版，各自使用独立的 PostgreSQL 和 Redis。客体启动方法和目录实验依赖见 [账号目录实验](../account-directory-lab/README.md)。实验账号只含合成数据。前端按原版本构建，本实验从 HTTP 读取页面使用的业务数据。

`state.py` 建立 50 个账号状态样本，分别读取完整和紧凑列表、开启和关闭运行数据，再逐行读取账号详情。它比较完整 JSON 树和分页顺序，包括键是否存在、空值、分组和账本字段。每个详情倒计时先用请求前后的客体时钟验证，再以已验证的截止时间表示，便于比较独立执行的两次请求。另有原目录的 8 行混合归属样本、Redis 故障与恢复、缺失和已删除记录、三种非管理员身份等检查。

`write_observations.py` 记录一个普通无凭据 API Key 账号的新建、重名、显式覆盖和归档恢复。每步记录 HTTP 状态、返回的账号编号、创建人、操作标记和数据库行数。覆盖与恢复后重新 GET，用于判断操作标记的生命周期。此脚本记录已知差异，实验结果单独保存。

从仓库根目录运行。先执行目录回归，再运行状态矩阵，最后在同一对隔离服务上执行写入观察。各构建使用全新的实验数据库。

```sh
export PYTHONDONTWRITEBYTECODE=1
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
python3 docs/recovery/account-directory-lab/directory.py /tmp/directory.json
python3 docs/recovery/account-state-lab/state.py /tmp/account-state.json
python3 docs/recovery/account-state-lab/write_observations.py /tmp/account-write.json
```

在修复前的构建上运行状态矩阵时，追加 `--baseline` 以保存全部差异。逐项证据覆盖管理员读取路径；账号写入的实验观察随结果文件提供。

[实测摘要](../account-state-comparison.json) · [压缩证据](../account-state-results.json.gz) · [业务对照报告](../../omnixai-version-comparison.html#account-state)
