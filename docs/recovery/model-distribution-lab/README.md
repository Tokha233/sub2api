# 模型用量、消费排名与按用户展开的明细

在项目的无网卡 Linux 客体中，将部署原件和恢复版分别启动为 `vreference` 和 `latest`，各自使用全新的测试数据库。Chrome 使用这两个进程的 API 和各自 ELF 所包含的界面资源。主机需要 Python、Playwright 及 Chrome。

从源码根目录运行，`SUB2_RECOVERY_GUEST` 指向上述客体目录。

```sh
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
python3 docs/recovery/model-distribution-lab/model_ledger.py /tmp/model-ledger.json
python3 docs/recovery/model-distribution-lab/model_browser.py /tmp/model-pages.json \
  /tmp/model-ledger.json "$ORIGINAL_DIST" "$RESTORED_DIST" "$DEPLOYED_ELF" "$RESTORED_ELF"
```

账本脚本以三名普通用户的八条用量记录独立计算用量、三种成本、排行和余项。覆盖请求模型、上游模型和两者的映射，也包含逐请求计费、图像输出和空模型名回退。管理员请求与普通用户对照同一组管理接口。

浏览器脚本从普通用户用量页、管理用量页和管理仪表盘进入。排名测试在已加载的应用中挂载真实组件，传入真实排名接口的第一名和合计数据。另传入零值、缺少字段和小数边界检查余项行为。部署仪表盘默认隐藏排名选项。
