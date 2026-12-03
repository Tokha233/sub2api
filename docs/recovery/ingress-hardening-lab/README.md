# 全站请求入口与公开认证请求体

`IngressHardening` 位于全局请求日志之后、会话上下文之前。保留路径在页面回退前结束，CONNECT 返回 405 和 Allow 响应头。公开认证路由组在后端模式检查和审计之前使用已有的 `RequestBodyLimit`，上限为 64 KiB。

`verify_functions.py` 专用于这次的两个 Go 1.27 Linux/amd64 函数。在装有 pyelftools 和 Capstone 5 的 Python 环境运行：

```sh
python3 docs/recovery/ingress-hardening-lab/verify_functions.py "$DEPLOYED_ELF" "$RESTORED_ELF" /tmp/ingress-functions.json
```

脚本按 Go 函数表提取完整函数范围，逐条读取机器指令。外部调用的相对位移替换为目标函数名。只读字符串的相对位移替换为该位置按实际长度读取的字节。其余机器字节，包括内部分支位移，参与同一份 SHA-256 核对。报告也保留各自未处理的函数哈希。

`http_matrix.py` 使用已有支付返回实验的无网卡客体和本地测试客户端。客体的 `http`、`page-meta` 和 `asset-meta` 回复需额外透传三个字符串头字段 `Allow`、`RequestID`（X-Request-ID）和 `NoSniff`（X-Content-Type-Options）。以一个新标签在两套独立的测试数据库上执行：

```sh
PYTHONPATH=docs/recovery/payment-return-lab SUB2_RECOVERY_GUEST="$GUEST_DIR" \
    python3 docs/recovery/ingress-hardening-lab/http_matrix.py /tmp/ingress-http.json paired
```

每个可执行文件测 40 项请求，包括页面、API、按范围和按头读取静态资源，以及普通测试用户的 65,535、65,536、65,537 字节登录请求。保留文件名使用本地合成路径。登录值不写入实验结果。对每个响应校验请求 ID 的格式和唯一性，对 CSP 中每次生成的 nonce 作归一化。用户信息只记录用于断言的字段。供应商配置与权限另复跑 48 项。运行注册数量、处理链长度和逐项结果见同级目录的 `ingress-hardening-comparison.json` 与 `ingress-hardening-results.json.gz`。
