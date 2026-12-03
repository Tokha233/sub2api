# 供应商审计页面与追加式账本

这组实验通过两个独立数据库，把供应商页面显示的记录和同一进程实际写入的审计行对应起来。每套构建使用新启动的无网卡测试客体。`vreference` 运行部署原件，`latest` 运行恢复版。浏览器以 UTC 显示时间，实际加载的静态资源均在对应 ELF 中核验。

从仓库根目录按顺序运行以下命令。两个静态目录均须与各自 ELF 中的资源匹配。Python 需要 Playwright 和 Chrome。

```sh
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
cd docs/recovery/vendor-audit-lab
python3 audit_ledger.py /tmp/audit-ledger.json
python3 audit_browser.py /tmp/audit-pages.json "$DEPLOYED_DIST" "$RESTORED_DIST" "$DEPLOYED_ELF" "$RESTORED_ELF"
python3 recovery_audit.py /tmp/recovery-event.json "$DEPLOYED_DIST" "$RESTORED_DIST" "$DEPLOYED_ELF" "$RESTORED_ELF"
python3 portal_tabs.py /tmp/vendor-tabs.json "$DEPLOYED_DIST" "$RESTORED_DIST" "$DEPLOYED_ELF" "$RESTORED_ELF"
```

账本实验先验证空列表，再写入独立供应商的历史样本。暂停和恢复调度由正常供应商接口产生。脚本逐字段核对新事件的接口响应与数据库行，校验时间落在请求窗口内，随后比对排序、条数、权限及追加约束。各供应商的合成数据限于该客体。

浏览器实验检查搜索嵌套元数据、联动筛选、页码复位、每页数量、模态框、更新后的记录、中英文和移动横向滚动。它使用可见的操作按钮、表格、翻页器和浏览器实际发送的请求，并从相邻的模型映射标签页返回审计。

恢复事件使用原件上的供应商 `recover-state` 在已暂停的健康账号上生成。验证原账号行和审核记录保持原值之后，程序将该条合成审计事件复制到恢复版测试库，核对两个页面的搜索和详情。恢复版的供应商 `recover-state` 写入接口仍待实现。
