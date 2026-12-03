# 兑换码、权益与管理界面对照实验

在无网卡的实验客体中运行部署原件与从源码强制重编的程序，分别使用独立的 PostgreSQL、Redis 和合成账户。客体传输、安装依赖和构建方式见 [支付实验说明](../payment-return-lab/README.md)。实验需要 Python 3.11 或更新版本、Python Playwright 和 Google Chrome。每次从干净实验库开始，或使用新的用户标签。

```sh
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
python3 docs/recovery/redeem-lab/browser.py "$LAB/browser.json" backend/internal/web/dist "$LAB/release-dist" "$ORIGINAL_ELF" "$LAB/release-elf" vouchers
node docs/recovery/redeem-lab/static.cjs backend/internal/web/dist "$LAB/release-dist" "$LAB/template.json"
python3 recovered-ui/verify-build.py . "$ORIGINAL_ELF" "$LAB/release-elf" "$LAB/build.json"
```

`SUB2_RECOVERY_GUEST` 指向已启动客体的控制目录。浏览器加载真实页面和 CSP，静态文件逐一在对应 ELF 中核验。API 请求通过客体内的普通用户及管理接口执行。测试使用本地生成的余额、并发和订阅兑换码，并将用户资料、历史记录与数据库中的钱包、并发额度和到期时间相互核对。

管理页实验包括跨页勾选、切换筛选、批量更新备注、按筛选导出 CSV、生成与下载订阅码、取消和确认删除。两个独立用户用于核对历史归属。管理界面的当前结果数来自列表，实验单独记录公开接口的分页形状、旧数组上限和业务错误消息。

`components.js` 在同一个 Chromium 页面挂载使用既有 Vue、Pinia 和国际化上下文的独立组件，比较 128 组分组徽标属性，以及共享表格选择的 12 个状态。实际生成表单中的分组下拉框另核对六种 Unicode 名称。原件和恢复版分别运行同一脚本。发布证据保留比较结果、DOM、HTTP 状态与本地账本读数。
