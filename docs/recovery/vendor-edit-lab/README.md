# 供应商账号编辑、费用倍率与审计

用两个独立的 PostgreSQL 数据库和 Redis 实例分别运行部署原件与恢复版。每次重建零网卡 Linux 客体，使用合成供应商登录和正常业务接口。测试账号关联一条已有的用量记录，便于检查修改账号倍率后是否改变历史结算金额。

`edit.py` 对照 71 个场景。每次提交都记录完整响应、账号、审批与归属、按优先级排列的分组、历史费用和审计。成功时再次读取账号。两套系统生成的创建和修改时间单独用各自的数据库时钟验证，同时记录修改时间是否真正变化。所用凭据为固定占位值，证据只保存密钥是否匹配及公开配置。并行用例用同一供应商的八个独立 HTTP 请求提交同一条备注，核对最终备注、历史费用和新增审计数。

重复分组用例的 HTTP 500、业务字段、原有分组和审计均一致。原件改变了账号修改时间，恢复版回滚整个事务。比较脚本会核对这两处布尔观测值，其他逐项差异会导致断言失败。

每个客体先按[供应商账号创建实验](../vendor-create-lab/README.md)准备。将本目录的 `guest_concurrent_edit.go` 加入客体 RPC，在 `perform` 中注册 `case "fixture-vendor-edit-together": return concurrentVendorInventoryEdit(q,r)`。这个本地入口只向固定测试编号提交备注。数据库中须无本轮账号、分组、代理和用量记录。首次用原件和上一版运行时，向编辑脚本追加 `--baseline` 保存修复前结果。

```sh
export PYTHONDONTWRITEBYTECODE=1
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
python3 docs/recovery/vendor-edit-lab/edit.py /tmp/vendor-account-edit.json
python3 docs/recovery/vendor-edit-lab/ui.py \
  "$ORIGINAL_DIST" "$ORIGINAL_ELF" "$RESTORED_DIST" "$RESTORED_ELF" /tmp/vendor-account-edit-ui.json
```

Chromium 在供应商账号列表打开编辑弹窗，修改备注，点击保存。随后刷新页面，再次打开同一账号，同时核对数据库中的备注、倍率、并发数、优先级、归属、审批和一条编辑审计。复用了部署资源的两种构建包含该页面，完整 Vite 构建的供应商页面仍待恢复。

本次验证普通 API Key 账号编辑。配置修改要求供应商具备相应权限。模板应用、启用上游账务探测与费率同步、其他账号类型及供应商专用前端源码仍有缺口。

[实测摘要](../vendor-edit-comparison.json) · [逐项结果](../vendor-edit-results.json.gz) · [整站报告](../../omnixai-version-comparison.html#vendor-edit)
