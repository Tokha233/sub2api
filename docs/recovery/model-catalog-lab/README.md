# 模型映射目录

`catalog_ledger.py` 使用项目的无网卡 Linux 客体，分别在部署原件和恢复版建立独立的管理员、普通用户与供应商测试身份。它验证管理端目录的增删改查、字段缺省与部分更新，并从供应商的只读接口核对最终数据。脚本会重置客体内专用于本实验的映射表。表中已有非实验映射时会停止。

从源码根目录运行，`SUB2_RECOVERY_GUEST` 指向上述专用测试客体，`vreference` 与 `latest` 分别运行部署原件和恢复版。Python 需要 Playwright 及 Chrome。

```sh
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
python3 docs/recovery/model-catalog-lab/catalog_ledger.py /tmp/catalog-ledger.json
python3 docs/recovery/model-catalog-lab/catalog_browser.py /tmp/catalog-pages.json \
  "$ORIGINAL_DIST" "$RESTORED_DIST" "$DEPLOYED_ELF" "$RESTORED_ELF"
```

浏览器从管理页面和供应商控制台进入，加载本进程 ELF 内的静态文件，并与其真实 API 交换数据。通过表单新增、修改、禁用与删除规则，模拟另一管理员已删除正在编辑的规则，检查报错后表单保留。供应商页面读取管理员刚保存的 API Key 映射。时间戳先核实由服务更新，再固定为已知 UTC 日期用于对照浏览器本地化显示。再次运行前先重置实验账本。

`shared_controls.js` 在实际 Vue 运行时内挂载共用工具栏，核对默认文案、输入去空格、清除操作和移动端标题显示。另可用常规前端 `pnpm run build` 生成的资源构建 Linux ELF，将其作为新客体的 `latest`，再次运行账本脚本后执行以下命令，核对普通前端的侧栏、管理员路由、表单与普通用户重定向。

```sh
python3 docs/recovery/model-catalog-lab/native_admin.py /tmp/native-admin.json "$NATIVE_DIST" "$NATIVE_ELF"
```
