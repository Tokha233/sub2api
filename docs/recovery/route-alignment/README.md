# 部署原件逐路由对齐清单

本目录把部署原件（`omnixai 0.2.25`，私有构建 `d4a484d`，ELF SHA-256
`c4fb87ad458adf60621a5bc8e4166d781eccad8e78099c6be92c08339c693573`）的 997 条运行时
路由与当前恢复源码（r891，提交 `c58ee4fa5`）的 891 条启动路由逐条对照。

## 方法与口径

* 路由清单来自 `复现实验/active_route_inventory.py` 在独立 QEMU 客体里调用 `route-inventory`
  RPC 得到的启动时注册表；两侧输入为 `deployed.json.gz`（原件）与 `stage.json.gz`（恢复版）。
* handler 名比较忽略闭包编号（`RegisterGatewayRoutes.func33` 与 `.func32` 视为同一注册位置）。
* 链长即该路由的中间件链长度；两侧链长不同时单独列出。
* `missing_with_source_method` / `missing_with_registration` / `frontend_refs` 是辅助检索列：
  用路由尾段在 `backend/` 与部署静态资源里做字符串检索，命中可能包含误报，恢复时必须逐条复核。

## 当前状态（r891）

| 分类 | 数量 |
|---|---:|
| 两侧共有且 handler、链长完全一致 | 774 |
| 两侧共有、handler 语义一致但链长差 1（多为网关路由 20 对比 19） | 109 |
| 两侧共有的匿名运行时条目（无法附着到路径） | 8 |
| 部署有、恢复版缺（具名 handler） | 72 |
| 部署有、恢复版缺（闭包 handler） | 1 |
| 部署独有、无法附着到路径的匿名运行时条目 | 33 |
| 部署路由合计 | 997 |

缺口的 73 条具名/闭包路由集中在：供应商账号动作（refresh、refresh-token、test、
reset-quota、duplicate、sync-upstream、set-privacy、reauthorize、recover-state、
upstream-billing-probe、ollama/opencode 用量会话）、OAuth 流程（claude、gemini、grok、
openai、antigravity）、cc-templates、proxies、tls-profiles、onboarding 队列与规则、
admin codex-wire、admin refresh-token、`/api/event_logging/v2/batch`。

## 复跑

```sh
python3 route_align.py <deployed.json.gz> <stage.json.gz> <源码根> <输出目录>
```

输出 `路由对齐清单.tsv`（997 行）与 `路由对齐摘要.json`。
