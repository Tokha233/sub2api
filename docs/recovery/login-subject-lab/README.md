# 登录账号限流

公开登录依次经过已有的请求体上限、IP 限流以及恢复的账号限流。账号限流读取邮箱，把规范化后的值作 SHA-256 散列，并复用现有 Redis 固定窗口实现。读取字段后，原请求体仍由登录处理函数解析，关闭请求体会转发给原始读取器。

## 比较构建

在安装了 pyelftools 和 Capstone 5 的 Python 环境下运行以下命令。

```sh
python3 docs/recovery/login-subject-lab/compare_code.py "$DEPLOYED_ELF" "$RESTORED_ELF" /tmp/login-code.json
```

脚本读取 Go 函数表，比较构造函数、通用及专用闭包、字段读取、请求体关闭以及两个编译器生成的 Read 包装函数。每条指令都保留操作码、寄存器、栈位置和内部跳转距离。外部直接调用使用目标函数名，静态引用使用其段名和跨函数的地址对应关系；静态段中的全部目标数据没有做逐字节比较。注册函数另行解码并核对邮箱字段、计数键前缀、窗口长度、次数和故障策略。

## 隔离实测

沿用 `docs/recovery/payment-return-lab` 的无网卡客体、测试客户端和独立数据库。将 `counter_fixture.go` 编入客体的本地测试监督程序，在其 `perform` 函数已有的动作分支中加入以下三项。计数操作只访问对应实验数据库中一个固定的合成邮箱键。

```go
case "login-subject-read", "login-subject-ttl", "login-subject-near-limit":
    if !ok {
        return fmt.Errorf("unknown fixture")
    }
    value, err := fixtureLoginSubject(q.Action, port)
    r.Text = value
    return err
```

两套新测试数据库启动后运行以下命令。

```sh
PYTHONPATH=docs/recovery/payment-return-lab SUB2_RECOVERY_GUEST="$GUEST_DIR" \
    python3 docs/recovery/login-subject-lab/auth_matrix.py /tmp/login-http.json
```

每个服务建立两个自有测试用户。实验先记录新窗口的实际期限，再由夹具将第一个用户置于短窗口的最后一个可用名额，核对两次正常登录的结果、计数和重试头。同时确认第二个用户可以登录、第一个用户已有的会话仍能读取资料。自然到期后再核对计数回到 1 和新的 15 分钟期限。结果只保留登录值是否已签发以及权限、响应和计数。入口回归另见 `ingress-hardening-lab/http_matrix.py`。

Go 单元测试覆盖限流器的 Redis 故障策略、字段读取后的请求体内容及关闭行为。完整的请求对照与计时数据收录于同级目录的 `login-subject-results.json.gz`。
