# 供应商额度卡与用量窗口

供应商可读取自己获准管理的 OpenAI 和 Grok 账号的额度卡。OpenAI 卡片的显式刷新会分别写入余额快照和额度券快照，再按实际写入结果记录供应商审计。共用的额度查询服务保留了上游“未报告额度券数量”和“明确为零”的差别。两种已配置的明细读取策略都在测试中运行。

## 复现实测

采用 `payment-return-lab` 的本地测试客户端、两套空白数据库，以及 `ingress-hardening-lab` 的无网卡客体。将本目录的 `quota_fixture.go` 编入客体监督程序，在原有 `startModelFixtures` 获得测试 TLS 配置后调用 `startQuotaFixture(cfg)`。在客体已有的临时测试证书 DNSNames 中加入 `chatgpt.com`，使发布程序内置的固定用量地址命中客体的只读样本。Grok 使用 `billing-fixture.test`。给监督程序的 `perform` 增加以下两个动作。

```go
case "quota-sample", "quota-sample-receipt":
    return quotaFixtureRPC(q, r)
```

样本服务器仅在包含部署原件且只有回环接口的客体内启动。它在客体的内存文件系统配置域名，统计收到的方法和路径，返回预置用量、余额、额度券及周月账单。实验使用合成身份与测试账号。

```sh
PYTHONPATH=docs/recovery/payment-return-lab SUB2_RECOVERY_GUEST="$GUEST_DIR" \
    python3 docs/recovery/vendor-quota-lab/quota_matrix.py /tmp/vendor-quota.json aligned
```

每个进程执行 52 项额度场景，包括账号归属、平台和类型、只读与刷新、数据遗漏、额度券日期缺失、上游错误、缓存部分成功及服务重启。金额以收到的十进制字符串校验。两侧的采集时间均先验证在客体实际运行窗口内，再归一化。数据库的余额快照采集时间还须与该次 HTTP 响应完全相等。原始对照见 `../vendor-quota-results.json.gz`。

Grok 用量测试建立五条账本记录，区分周内、仅月内、窗口外及另一账号，并包含一条零输出记录。周内 2 笔共 160 tokens，月内 3 笔共 232 tokens。每个窗口独立断言请求数、token 数、账号成本、标准成本、用户成本，以及三种含零输出的成本。
