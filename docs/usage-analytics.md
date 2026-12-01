# 本地精确账本、Studio 校准与用量看板

## 为什么采用本地账本 + 手动校准

Command Code 官方公开文档当前提供 Provider API（`/provider/v1/models`、`/chat/completions`、`/responses`、`/messages`），每条流式响应末尾均会返回真实的 Token 用量，但尚未向第三方 API Key 开放官方账户配额查询接口。为严格遵守安全与合规边界（不伪造 CLI 指纹、不探测未公开内部接口），`dsh-commandcode` 采用以下组合方案：

1. **本地精确用量账本**：每次通过 DSH 完成对话后，自动将账号、路由、模型、Input / Output / Cache Read / Cache Write Token、是否为 `:free` 模型、以及按公开模型费率（含 MOAT 批发价与高峰时段倍率）计算的估算 USD 金额原子写入 `~/.dsh/cache/dsh-commandcode/usage-ledger.json`。
2. **滑动窗口与每日免费计数**：
   - 自动汇总最近 **5 小时**、**7 天**、**30 天** 窗口估算消耗，按账号所选套餐档位（`Go` / `GOAT` / `Pro` / `Max 10×` / `Max 20×` / `Team Pro` / `MOAT` / `Pay-as-you-go`）换算为百分比进度条与剩余可调用次数。
   - 独立追踪每个账号当日（UTC）`:free` 免费模型调用次数（`used / 1,000`），每日 `00:00 UTC` 自动归零。
3. **Studio 手动校准**：如果你同时在 Command Code CLI、IDE 或其他客户端消耗了额度，可在「额度弹窗 → 校准」或「账号卡片 → 校准」中输入 [Command Code Studio](https://studio.commandcode.ai) 当前显示的 5 小时 / 周 / 月百分比及今日免费次数。校准后，后续 DSH 请求将自动从该基准精确累加；亦可随时点击「清零窗口」重置基准。
4. **可选自定义用量端点**：若你有自建的兼容用量查询网关，可在「高级设置 → 自定义用量端点地址」填入 URL，插件将携带该账号 Bearer Key 拉取兼容 JSON 窗口数据。

## 用量看板与 CSV 导出

- 支持 **今天 / 7 天 / 30 天 / 90 天** 四个 UTC 日历日区间。
- 顶部提供总请求数、总 Token、缓存命中率与估算 USD 金额 4 张 KPI 卡片。
- 每日趋势图支持 **Token 构成 / 请求数 / 估算金额** 三种视图，点击图例可单独显隐序列并自动重算 Y 轴，支持方向键与回车/Escape 键盘导航。
- 点击「导出 CSV」可下载标准 RFC 4180 CSV（包含防公式注入转义）。
