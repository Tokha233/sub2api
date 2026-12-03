# 充值入账、套餐续期与退款实验

使用同一客体内的两个独立服务、数据库和本地测试商户。每个商户仅在客体的回环地址监听，由系统随机分配端口和临时商户密钥。应用照常通过 EasyPay 接口向商户查询订单和发起退款。商户仅处理已登记的合成订单，控制接口通过客体已有的本地 RPC 更新收据。

在已有的零网卡实验客体 RPC 工程中应用 `guest-cashier.patch`，拷入 `guest_cashier.go`，按原方式将 RPC 编译为 Linux ARM64 后装入实验镜像。用部署原件和本次强制重编的 Linux AMD64 程序启动客体。前端与程序的构建方法见相邻的 `payment-return-lab/README.md`。

在项目根目录运行下面两条命令。需要 Python Playwright、Google Chrome、部署原件和已经启动的实验客体，`SUB2_RECOVERY_GUEST` 指向该客体的控制目录。每次完整复跑从空实验库开始，两端使用相同的运行标签。

```sh
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
python3 docs/recovery/settlement-lab/settlement.py "$LAB/settlement.json" settle
python3 docs/recovery/settlement-lab/browser.py "$LAB/browser.json" backend/internal/web/dist "$LAB/forced" "$ORIGINAL_ELF" "$LAB/settlement-elf" buyer
```

第一条命令通过管理接口配置合成商户、优惠阶梯、手续费和两周套餐。普通用户下单后，本地商户记录付款结果，应用通过正常订单验证接口完成入账或分配订阅。退款实验检查用户申请、部分退款、整单退款、渠道拒绝后的钱包回滚和重试，以及续期退款后的剩余天数。

第二条命令在真实页面输入金额，再从购买、付款结果和我的订阅页完成充值、首购和续期。浏览器按原件的 CSP 加载资源，拦截站外请求。浏览器收银台弹窗使用本地静态页，后台查询仍由客体内测试商户处理。显示用的四组配额和到期条件由脚本写入夹具库，随后从用户页面读取。结果文件保留已验证的状态和金额，不包含购买链接、签名或登录令牌。
