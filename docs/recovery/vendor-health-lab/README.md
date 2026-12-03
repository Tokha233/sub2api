# 账号维护、人工锁与流式账单

在项目的无网卡 Linux 测试客体中运行。客体内有两个独立的数据库和两个 API 进程，`vreference` 使用部署 ELF，`latest` 使用源码编译的 ELF。流式上游由客体内的本地服务提供。启动一个新客体后，从源码根目录运行下列脚本。

```sh
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
python3 docs/recovery/vendor-health-lab/compare.py /tmp/account-health.json
python3 docs/recovery/vendor-health-lab/transactions.py /tmp/account-transactions.json
python3 docs/recovery/vendor-health-lab/vendor_reference.py /tmp/vendor-recovery-reference.json
python3 docs/recovery/vendor-health-lab/stream_billing.py /tmp/stream-billing.json
```

- `compare.py` 比较 12 组供应商授权响应、18 组人工锁、2 组普通账号对照与 3 组配置版本。锁定场景核对请求前后的完整账号行、供应商绑定、审核行及审计数量。发生成功探测时，先核对响应和落库值相同，并验证成功时间落在数据库计时时间窗内，再比较两个进程。
- `transactions.py` 在恢复版上进行两个事务测试。把 `manual_hold_fixture.go` 编入客体的专用 RPC 程序，并将 `fixture-concurrent-manual-hold` 分派给 `compareConcurrentManualHold`。该夹具用本地测试管理员登录，持有专用账号的维护事务，等待数据库报告 HTTP 请求正在竞争行锁，再提交维护变更。第二个用例向测试账号附加临时数据库约束，检查写入失败时账号与调度事件一同回滚。
- `vendor_reference.py` 单独记录部署原件的供应商 `recover-state` 行为。8 个样本包括跨供应商访问、退役、人工锁、普通错误和健康账号的审计结果。这组样本用作后续恢复的参照。
- `stream_billing.py` 为每种结尾和用量显示选项分别建立独立的测试用户、余额、账号与分组。它核对实际到达上游的次数、路径、客户端分块和余额，并轮询异步写入的用量行。请求 ID 和创建时间会先核实类型及流内一致性，再比较其余字段。每次复跑使用新的客体。
