# 编辑部署版业务界面

`modules/` 内有 56 个从香港发布程序提取、排版并核对过语法树的 ES 模块，覆盖账单、支付、使用量、供应商、组和看板页面。文件名与浏览器实际请求的资源一致。原 Vue 单文件组件和编译前的变量名仍然缺失。

在源码工程根目录执行以下命令生成可预览的完整前端。需要 Python 3 和 Node.js，验证环境使用 Node 24。

```sh
python3 recovered-ui/build.py --output build/recovered-ui
```

未编辑的模块使用 `original-modules.tar.gz` 中逐项校验的发布字节。编辑 `modules/` 下的 JavaScript 后再次执行命令，修改会出现在指定输出目录。构建会解析并链接 177 个 ES 模块，检查语法、静态导入和导出。页面样式、图片和其余业务依赖来自 `backend/internal/web/dist`。

要把已编辑的界面编入 Go 程序，在源码工程根目录执行：

```sh
python3 recovered-ui/build.py --embed
cd backend
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -mod=readonly -buildvcs=false -trimpath -tags embed -o sub2api ./cmd/server
```

`build.py` 在临时目录完成验证后才更新嵌入文件。将某个模块恢复为归档中的可编辑初始文本，再运行 `--embed`，可恢复该模块的原始发布字节。修改之前可用版本控制保留自己的改动。上游 `frontend/` 目录仍可用来阅读公开版 TypeScript 和 Vue 组件。

