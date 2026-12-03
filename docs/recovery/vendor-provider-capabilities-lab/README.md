# 供应商门户的服务配置读取

供应商登录后可以读取 Gemini、Grok 的服务配置摘要。两个 GET 端点共用既有的服务配置读取函数。`matrix.py` 将同一组操作分别发给部署原 ELF 和恢复 ELF，逐字段比较响应。配置矩阵使用测试管理员、普通用户和供应商身份，供应商服务账号数在读操作前后都为零。

测试覆盖默认配置、只打开 Gemini、只打开 Grok、两者都打开、恢复默认配置。每个配置点都会读取两个供应商身份的接口，以及同一配置的管理员接口。另测匿名、普通用户和管理员访问供应商路由，以及供应商暂停、恢复、删除时自身与另一供应商的读取结果。

使用此前的无网卡客体和 `docs/recovery/payment-return-lab` 中的本地测试客户端。在客体测试监督程序的 `spawn` 分支，将本目录的 `fixture_env.go` 随监督程序编译，在原有的指标配置分支前插入以下判断。它为四种固定测试模式提供启动时环境变量。

```go
if extra, ok := capabilityFixtureEnvironment(q.Payload); ok {
    env = append(env, extra...)
} else if q.Payload != "" {
    // 此处保留原有的 prepareMetricFixture 分支。
}
```

在空白的两套测试数据库中运行，以不同的简短字母数字标签区分复跑。

```sh
PYTHONPATH=docs/recovery/payment-return-lab SUB2_RECOVERY_GUEST="$GUEST_DIR" \
    python3 docs/recovery/vendor-provider-capabilities-lab/matrix.py /tmp/capabilities.json paired
```

成功、权限和生命周期结果来自实际 HTTP 请求。服务依赖缺失时的 503 返回码和错误文本由原件的两个只读处理函数确认，并在恢复代码的 Go 单元测试中触发。证据见同级目录中的 `vendor-provider-capabilities-comparison.json` 和 `vendor-provider-capabilities-results.json.gz`。
