# 管理员批量刷新与任务进度

`compare.py` 先在原件和恢复版的独立数据库里创建测试身份与一个无凭据的 API Key 类型账号，再逐项比对完整 HTTP 响应。时间戳要落在客体数据库时钟的采样窗口内，任务编号要符合 UUID v4 格式，同一终态重复查询要返回相同内容。列表用例核对状态码、总数和实际返回的账号编号。

实验使用已有的零网卡 Linux 客体与 `payment-return-lab/guest_client.py` 控制接口，两个应用名为 `vreference` 和 `latest`。共享夹中的 `control.sock` 和 `synthetic-pass` 由客体启动工具生成。脚本会重启测试进程，临时改名测试账号表并在 `finally` 恢复。请使用独立的实验数据库。运行浏览器测试的主机安装了 Python Playwright 和 Chrome。

从仓库根目录执行以下命令。环境变量中的路径分别指向正在运行的实验客体、两份 ELF 及其对应的前端资源目录。

```sh
export PYTHONDONTWRITEBYTECODE=1
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
python3 docs/recovery/batch-refresh-lab/compare.py /tmp/batch-refresh-results.json
python3 docs/recovery/batch-refresh-lab/client.py \
  "$ORIGINAL_DIST" "$ORIGINAL_ELF" "$RESTORED_DIST" "$RESTORED_ELF" /tmp/batch-refresh-browser.json
python3 docs/recovery/batch-refresh-lab/history.py /tmp/batch-refresh-history.json vreference latest
```

另需设置 `SUB2_RECOVERY_GUEST` 指向该客体的共享目录。浏览器脚本将页面请求交给对应进程，并在每个实际加载的静态资源上核对 ELF 内嵌字节。历史实验会从空的进程内任务表开始，为每套程序提交 1,002 个只有缺失账号编号的任务。提交和读取均使用客体内的测试管理员。

Go 单元测试覆盖请求结束后后台任务继续运行、成功和警告计数、结果快照独立性、活动任务与终态历史的边界。前端使用受控时钟验证重复点击、成功、部分失败、页面卸载和轮询超时。

```sh
go -C backend test ./internal/handler/admin -run '^TestBatchRefresh'
(cd frontend && pnpm exec vitest run src/views/admin/__tests__/AccountsView.selectAllResults.spec.ts)
```

三种 Linux/amd64 构建均使用 Go 1.27.4、`CGO_ENABLED=0`、`-tags embed`、`-trimpath` 和 `-buildvcs=false`。本轮的链接参数为 `-s -w -X main.Version=0.2.25-local-recovery -X main.Commit=partial`。默认构建使用仓库中已有的部署前端资源，强制重编在独立工作副本运行 `python3 recovered-ui/build.py --compile-sources --embed`，完整前端在另一份副本进入 `frontend` 运行 `pnpm run build`。之后均在 `backend` 目录编译 `./cmd/server`。前端使用锁文件的依赖和 pnpm 9.15.9。

[逐项摘要](../batch-refresh-comparison.json) · [实验结果](../batch-refresh-results.json.gz) · [版本与业务对照报告](../../omnixai-version-comparison.html#batch-progress)
