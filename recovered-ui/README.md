# 编辑部署版业务界面

`manifest.json` 将 85 个部署模块关联到可编辑文件。日志导出页面的 Vue 单文件组件位于 `views/LogExportView.vue`，邀请、返佣和转账三个管理标签页直接使用 `frontend/src/views/admin/affiliates/` 下的对应 Vue 文件。用户订单、管理订单、订单表格和状态徽标也直接编译公开源码。管理订单模块同时编入退款表单和日期格式化函数。模型广场页面从导航、筛选、分组、价格表和数据请求源码构建，共享的 BrandLogo 组件也可重编。用户用量页面直接编译 `frontend/src/views/user/UsageView.vue`，并编入错误请求表和详情弹窗。邀请、返佣和转账页共用的记录表、线下提现登记弹窗与幂等请求工具也由源码构建。共享分页组件支持紧凑布局、自定义每页条数和本地化的页码标签。支付二维码、支付结果、Stripe、Airwallex 和微信支付回调页也直接编译对应的 Vue 源码。用户订阅页编入到期日期、剩余时长和一次性日额度的计算源码。购买页直接编译金额输入、支付方式选择、套餐卡片、支付状态面板，以及有效期、支付跳转与恢复逻辑。用户与管理兑换页、通用确认框、分组选项及分组徽标也均可从 Vue 重编。用户兑换页编入兑换及历史记录 API；管理员切换兑换码类型或状态时回到第一页并清空勾选。管理套餐、套餐编辑框、营收统计卡片、日营收曲线与加载指示器已接入源码构建。用量趋势、端点分布、模型分布、用户消费排名、分用户成本明细及共用的成本显示、主题和语言切换逻辑也可从源码构建。趋势图跟随明暗主题，端点图分别计算含零输出与不含零输出的占比。31 个 Vue 入口合计使用 46 个 Vue 文件及 10 个 TypeScript 辅助文件。另有 18 个 TypeScript 入口，通过 `entries/` 下的导出适配文件连接 16 份 TypeScript 业务源码、端点分布、模型分布、用户明细、语言切换、资源工具栏与映射表六个 Vue 组件和两份共享 SVG，包括 `frontend/src/api/{usage,groups}.ts`、`frontend/src/composables/usePersistedPageSize.ts`、`frontend/src/utils/tablePreferences.ts`、`frontend/src/components/payment/{paymentFlow,providerConfig}.ts`、`frontend/src/views/user/paymentUx.ts`、支付 API、支付状态仓库、币种格式、充值优惠计算、平台配色和跨页表格选择。73 个发布 JavaScript 模块位于 `modules/`，已排版并核对语法树，覆盖账单、支付、用量、供应商、分组、表格和图表。日志导出组件根据部署行为重建，原作者的源码文本仍缺失。

在工程根目录运行以下命令可生成完整前端。基线组装需要 Python 3 和 Node.js。修改或主动编译 Vue 组件还需 Node.js 24 和前端锁文件指定的 Vue 3.5.43。下面的命令使用部署 Dockerfile 指定的 pnpm 9.15.9。

```sh
python3 recovered-ui/build.py --output build/recovered-ui
```

模型映射管理页面和供应商页共用的搜索工具栏、只读映射表均可通过 Vue 源码编辑。

供应商控制台的审计面板位于 `frontend/src/components/vendor/VendorAuditPanel.vue`。它在编译时与现有控制台 JavaScript 入口合并。面板的源码和控制台中其余已恢复的 JavaScript 都可独立编辑。

未编辑的模块使用 `original-modules.tar.gz` 中经 SHA-256 校验的发布字节。编辑 JavaScript、Vue 或已登记的 TypeScript 文件后，重复运行构建即可使用改动。使用 `--compile-sources` 可强制重编全部 49 个源码入口。`--compile-vue` 单独强制重编 31 个 Vue 入口，已编辑的 TypeScript 文件在两种模式下都会生效。

```sh
corepack pnpm@9.15.9 --dir frontend install --frozen-lockfile
python3 recovered-ui/build.py --compile-sources --output build/recovered-ui
```

`compile-vue.cjs` 调用 Vue 的单文件组件编译器，并把静态导入绑定到部署版 Vue、页面布局、API 和表格模块。Stripe 和 Airwallex 按需加载部署版 SDK 模块。Airwallex 沿用发布版的依赖列表加载 CSS，预加载由应用内的 Vite 运行时处理。管理订单的本地依赖由前端锁文件中的 Rollup 4.54.0 打包。每个依赖的源码校验值均记录于清单中，修改退款表单或日期函数会触发管理订单模块重编。4 个订单模块、用量页面、用量 API 和分页偏好和已排版的支付模块也保留直接编辑 `modules/` 下 JavaScript 的入口，同时修改两种源码时，构建会指出冲突。添加组件依赖时需在该文件登记部署模块的实际导出名。构建会解析并链接 177 个 ES 模块。模型广场的外部 CSS 从三个组件的作用域样式生成，Tailwind 按 `frontend/tailwind.config.js` 的主题展开 Markdown 样式中的 `@apply`。构建沿用部署版的作用域标识和 Vite 5 的 CSS 压缩方式，未编辑时可逐字节复现发布的样式表。改变主题会触发页面与样式表一起重编。部署版的导航栏、Logo 变体和站名规则在 `views/PlazaNavBar.vue`、`views/BrandLogo.vue` 和 `views/branding.ts` 中。分页控件的作用域样式从 `frontend/src/components/common/Pagination.vue` 生成，默认内容重编后与部署版 662 字节的 CSS 文件相同。购买页和共享图标模块的五种支付图标由 Vite 5.4.21 直接从 SVG 编译。`frontend/src/styles/announcement-markdown.css` 可重编全站样式表中连续的 8,321 字节。构建在检查两侧唯一边界后替换这一段，保留样式表其余部分的改动。其余图片及未接入构建的资源来自 `backend/internal/web/dist`。

要将修改编入 Go 程序，在工程根目录执行以下命令。给第一条命令加上 `--compile-sources` 会嵌入全部 49 个重新编译的模块及模型广场、分页控件、公告、兑换页、分组选项、加载指示器和语言切换组件的 CSS。

```sh
python3 recovered-ui/build.py --embed
cd backend
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -mod=readonly -buildvcs=false -trimpath -tags embed -o sub2api ./cmd/server
```

所有组件和模块先在临时目录完成编译与链接，再写入 Go 嵌入目录。将可编辑文件恢复到此版本并执行 `--embed`，对应模块会恢复为原始发布字节。
