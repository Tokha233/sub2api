# 支付页面与订单回跳对照实验

原件和恢复版分别使用隔离 QEMU 客体中的 `vreference` 和 `latest` 服务。每套服务使用各自的 PostgreSQL 数据库和 Redis。需要本项目已有的无网卡实验客体、部署原件、Python Playwright、Google Chrome 及锁文件中的前端构建依赖。客体的 Unix 控制套接字支持 `status`、`sql`、`http`、`stop`、`spawn`，HTTP 转发会保留页面 CSP。

在项目根目录将完整的源码重编前端输出到临时目录，编译带嵌入资源的测试程序，然后将嵌入目录恢复到发布基线。

```sh
python3 recovered-ui/build.py --compile-sources --output "$LAB/forced"
python3 recovered-ui/build.py --compile-sources --embed
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go -C backend build -mod=readonly -buildvcs=false -trimpath -tags embed -ldflags '-s -w -X main.Version=0.2.25-local-recovery -X main.Commit=partial' -o "$LAB/payments-elf" ./cmd/server
python3 recovered-ui/build.py --embed
```

在该客体启动部署原件和刚编译的程序。`LAB` 指向本机实验目录，`ORIGINAL_ELF` 指向部署原件，`SUB2_RECOVERY_GUEST` 指向客体控制套接字和临时密码所在目录。两套服务分别使用客体的 8081 和 8082 端口。脚本会检查 QEMU 的 `-nic none` 参数、启动镜像和数据库名称。订单夹具会重置测试库内 788001–788019 号记录。

```sh
python3 docs/recovery/payment-return-lab/orders.py "$LAB/orders.json"
python3 docs/recovery/payment-return-lab/browser.py "$LAB/browser.json" backend/internal/web/dist "$LAB/forced" "$ORIGINAL_ELF" "$LAB/payments-elf"
```

`orders.py` 检查读取权限、公开字段、取消后的状态和钱包余额。`browser.py` 运行真实应用路由，核验加载的前端资源存在于对应 ELF 内。它调用 `checkout_return.py` 配置合成 EasyPay 商户，走正常下单流程并在未登录浏览器读取本站签发的回跳链接。商户订单号和数据库自动分配的 ID 在双端文字比对前统一为占位符。签名、授权头与本地登录令牌不写入结果。

Stripe 和 Airwallex 的两个 SDK 实验使用本目录的本地替身。它们核对页面传给 SDK 的配置、控件和返回地址。浏览器拦截全部站外请求。轮询实验在浏览器停留期间修改夹具订单状态，检查重新读取后的显示和本地快照清理。每次重新执行都会创建新的合成回跳订单。
