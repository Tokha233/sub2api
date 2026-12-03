# 套餐管理与营收复测

实验使用两个隔离数据库、同一批测试身份、部署原 ELF 和从当前源码重编的 Linux ELF。使用已有支付返回实验的无网卡客体、guest_client.py 和 checkout_fixture.py。套餐测试通过浏览器操作管理页和购买页，营收测试先走本地测试商户的支付、退款流程，再插入指定日期和币种的合成订单。

在空白客体按以下顺序执行。环境变量 `SUB2_RECOVERY_GUEST` 指向该客体目录，`PYTHONPATH` 包含 `docs/recovery/payment-return-lab`。结算脚本中的 `period` 同时用于后续脚本的测试账号和分组名称。

```sh
python3 docs/recovery/settlement-lab/settlement.py /tmp/settlement.json period
python3 docs/recovery/plan-revenue-lab/dashboard.py /tmp/dashboard.json
python3 docs/recovery/plan-revenue-lab/pages.py /tmp/pages.json "$DEPLOYED_DIST" "$COMPILED_DIST" "$DEPLOYED_ELF" "$COMPILED_ELF" month
node docs/recovery/plan-revenue-lab/static.cjs "$DEPLOYED_DIST" "$COMPILED_DIST" /tmp/plan-templates.json
```

`dashboard.py` 用 PostgreSQL 取出符合时间、状态条件的明细，用十进制金额独立计算每个输出字段。22 笔合成订单覆盖 12 名用户、四个时间窗口、日元、欧元、美元和区间外待付订单。人民币数据来自实际测试结算。排名金额均不相同；并列名次及午夜临界时刻未覆盖。测试付款及退款均在客体内完成。

`pages.py` 核对两个应用各自发出的套餐保存请求、管理表格、用户卡片、上下架和删除结果、权限状态码与 Chart.js 内的金额线、订单条数线和坐标轴。它还挂载正式加载组件并读取 17 组属性对应的可访问名称、实际宽度和动画。测试证据和应用哈希见同级目录的 `plan-revenue-comparison.json` 和 `plan-revenue-results.json.gz`。

