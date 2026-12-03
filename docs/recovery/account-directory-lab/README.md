# 管理员账号目录与费用排序

`fixture.py` 在独立测试数据库中建立两个供应商、账号归属和分组，写入常规用量、零输出用量、历史用量和错误记录。所有账号均为无上游凭据的 API Key 类型。控制接口复用 [批量刷新实验环境](../batch-refresh-lab/README.md)。`SUB2_RECOVERY_GUEST` 指向该零网卡虚拟机的共享目录。

从仓库根目录执行下列命令。两份资源目录要对应各自正在运行的 Linux 程序。为核对完整 Vite 前端，给浏览器脚本追加 `--native`。

```sh
export PYTHONDONTWRITEBYTECODE=1
export PYTHONPATH="$PWD/docs/recovery/payment-return-lab"
python3 docs/recovery/account-directory-lab/directory.py /tmp/account-directory.json
python3 docs/recovery/account-directory-lab/ui.py \
  "$ORIGINAL_DIST" "$ORIGINAL_ELF" "$RESTORED_DIST" "$RESTORED_ELF" /tmp/account-directory-ui.json
python3 docs/recovery/account-directory-lab/shape.py /tmp/account-directory-fields.json
```

`directory.py` 核对列表排序后的实际行、分页、归属、费用、24 小时指标和运行计数，核对相同过滤条件下的完整池汇总响应。它还通过管理接口重新分配一个实验账号，再恢复原归属，检查 ETag 条件请求。时间戳必须处于请求开始和结束的客体时钟采样之间，分钟边界需与采样时间一致。数据依赖暂不可用、缓存时钟暂不可用均使用本地实验服务，测试在退出时恢复相关设置。

`ui.py` 在部署界面点击归属下拉框，读取八行数据中的归属、费用、请求、成功率和限流次数。完整 Vite 前端另测列表确实发送运行计数参数并显示测试账号。`shape.py` 只记录缺少、额外或值不同的字段名称，可用于继续恢复完整响应。

[逐项摘要](../account-directory-comparison.json) · [实测结果](../account-directory-results.json.gz) · [对照报告](../../omnixai-version-comparison.html#account-directory)
