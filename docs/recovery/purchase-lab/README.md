# 购买页与公告样式实验

使用部署原件和从源码强制重编的 Linux 程序，沿用 [本地测试商户](../settlement-lab/README.md) 的独立数据库、Chrome、配置和无网卡客体。先运行该说明中的入账与浏览器实验，再在同一客体运行下列命令。两个程序分别使用自己的嵌入资源，逐个核对浏览器加载文件在对应 ELF 中的原始字节。

```sh
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
python3 docs/recovery/purchase-lab/browser.py "$LAB/interface.json" backend/internal/web/dist "$LAB/forced" "$ORIGINAL_ELF" "$LAB/purchase-elf" inspect
```

帮助 Markdown、活动换行、图片放大预览和平台展示使用实际管理设置和用户接口。脚本在退出时恢复帮助设置。为同时覆盖五种渠道外观、空渠道和零至三份在售套餐，脚本另在普通用户的浏览器中替换 `checkout-info` 响应，保留原应用的页面、组件和 CSS。脚本还在页面内更新公开设置仓库的订阅开关，检查仅充值、仅订阅和两项均关闭时的页面切换。这些展示用例只操作选择、限额、取消和续期选单。入账、价格、查询、退款和真实钱包变更由相邻的本地商户实验单独核对。

在项目根目录用 `python3 recovered-ui/verify-build.py . "$ORIGINAL_ELF" "$LAB/purchase-elf" "$LAB/verified.json"` 复查 230 个嵌入文件、编辑触发编译和失败后保留之前构建的行为。共享公告样式测试还会修改同一文件中独立的前后两段，确认重新编译和恢复操作均能保留它们。
