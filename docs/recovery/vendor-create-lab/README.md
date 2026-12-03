# 供应商自助创建普通 API Key 账号

在零网卡 Linux 实验环境中对照部署原件和恢复版，各自使用独立 PostgreSQL 和 Redis。通过供应商登录和正式 HTTP 入口提交合成数据，随后通过供应商账号详情和数据库核对结果。实验使用不可外联的地址、本地测试代理引用和占位密钥。启动步骤及测试身份见[供应商实验](../vendor-health-lab/README.md)。

`create.py` 包含 65 组对照，覆盖身份、供应商策略、输入校验、归属分组、并发数和优先级上限、审批、库存容量、重名提示、确认覆盖、费用倍率和分组顺序。逐组比较完整 JSON 响应以及账号、归属、审批和审计记录。数据库生成的时间戳必须落在各自客体时钟的采样区间内。凭据只记录键名、合成键是否匹配和占位服务地址。普通独立账号的并行创建场景检查八个请求各自的结果和审计记录。

将 `concurrent_vendor.go` 加入本地客体 RPC 的 Go 包，并在 `perform` 中注册 `case "fixture-vendor-create-together": return concurrentVendorInventoryCreate(q,r)`。该入口仅处理八个固定请求，使用现有实验供应商及客体环境变量 `GUEST_FIXTURE_PASS`。同一客体运行[管理员写入回归](../account-write-lab/README.md)时还需该实验的并发夹具。

每次从全新实验数据库运行。修复前的版本在 `create.py` 后追加 `--baseline` 保存差异。

```sh
export PYTHONDONTWRITEBYTECODE=1
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
python3 docs/recovery/vendor-create-lab/create.py /tmp/vendor-create.json
python3 docs/recovery/vendor-create-lab/ui.py \
  "$ORIGINAL_DIST" "$ORIGINAL_ELF" "$RESTORED_DIST" "$RESTORED_ELF" /tmp/vendor-create-ui.json
```

浏览器用例操作部署版的供应商向导。创建成功会关闭向导，重复提交会显示创建失败。关闭提示后，账号和创建审计记录各有一条。默认构建和重编部分部署前端入口的构建均包含该向导。完整 Vite 工程的供应商页面仍待恢复，其后端可运行 HTTP 和数据库对照。

本轮覆盖普通 API Key 的单账号创建。其他凭据类型和带模板的创建、供应商账号编辑与批量导入仍有缺口。恢复版沿用供应商审批和管理员停用约束，相关状态另做独立回归。

[实测摘要](../vendor-create-comparison.json) · [逐项结果](../vendor-create-results.json.gz) · [整站报告](../../omnixai-version-comparison.html#vendor-create)
