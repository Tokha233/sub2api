# 用量图表、零输出成本与管理查询时间

`chart_ledger.py` 在原件与恢复版各自的本地 PostgreSQL 数据库内生成两个用户。普通用户的三条记录落在两个端点，其中一条输出为零。另一个用户的记录用于检查账户隔离。`date_windows.py` 另写入 14 条历史记录，时间涵盖纽约夏令时切换日、整秒、半秒和下个统计区间的起点。

使用 `payment-return-lab` 的本地测试客户端、`redeem-lab` 的浏览器驱动和项目的无网卡客体。启动客体时使 `vreference` 运行部署原件，`latest` 运行待测恢复版。环境变量 `SUB2_RECOVERY_GUEST` 指向该客体，`PYTHONPATH` 需包含 `payment-return-lab` 和含 `capture_dashboard_scope_queries.py` 的复现实验目录。每个新客体先运行账本脚本，再运行时间矩阵和页面实测。

```sh
python3 chart_ledger.py /tmp/chart-ledger.json
python3 date_windows.py /tmp/chart-windows.json
python3 browser_charts.py /tmp/chart-pages.json "$ORIGINAL_DIST" "$RESTORED_DIST" "$DEPLOYED_ELF" "$RESTORED_ELF"
```

Chrome 通过程序的正常 `/usage` 和 `/admin/usage` 页面读写浏览器状态并调用各自的 API。每个静态资源都须能在对应 ELF 中找到相同字节。管理员页面以当天 UTC 正午为浏览器时间，使两个窗口的秒级起止值可逐项比较。其他组件输入在同一页面中使用实际 Vue、Chart.js 和翻译文件挂载。用量页实际移动鼠标后检查 Chart.js 显示的提示文字，明细请求核对 HTTP 状态和渲染出的用户、费用与 token。样本金额仅来自本地测试数据库。
