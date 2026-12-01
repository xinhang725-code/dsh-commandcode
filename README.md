# dsh-commandcode

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

简体中文 | [English](README.en.md)

面向 [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/dsh) 的 **Command Code** 插件：完整接入 [Command Code 官方 Provider API](https://commandcode.ai/docs/provider-api)（`https://api.commandcode.ai/provider/v1`），提供 100+ 实时目录模型、**零费率（`:free`）免费通道**、多账号顺位与无损故障切换、本地精确用量账本 + Studio 手动校准、7 标签独立控制台、5 种输入栏额度样式、侧边栏额度卡片及零数据保留（ZDR）支持。

> 架构致谢：本插件界面与交互架构完整致敬并 1:1 复刻自 MIT 开源项目 [Duskriver/dsh-opencode-go](https://github.com/Duskriver/dsh-opencode-go)，所有上游请求均严格基于 Command Code 官方公开 Provider API。

## 核心特性

- **一等免费模型支持（`:free`）**
  - 自动发现 Command Code 零费率模型（如 `recursive/flint-v1.0:free`、`stealth/glyph-cluster:free`），成本 `$0`，每账号每日最高 **1,000 次免费请求**。
  - 在设置页或控制台概览一键开启「免费通道」后，自动注册独立路由 `dsh-commandcode-free`；模型选择器中为免费模型展示绿色 `免费` / `Free` 徽章，对话输入栏与侧边栏实时显示当日免费请求计数（`used / 1,000`）。
  - 支持复用已保存的 Command Code API Key 并在多账号间自动回退切换（被限流账号自动进入 60s–15m 被动冷却）。
- **100+ 官方模型实时发现与智能协议路由**
  - 实时请求 `GET /provider/v1/models`（支持 `ETag` 与磁盘缓存 `~/.dsh/cache/dsh-commandcode/`），结合官方定价、MOAT 批发价、上下文阶梯价、输入模态及 DeepSeek V4/V4.1 高峰时段（周一至周五 `01:00–04:00` 与 `06:00–10:00 UTC` `2×`）自动补全元数据。
  - 自动匹配最佳协议端点：Claude 系列及仅支持 `/messages` 的模型走 Anthropic Messages（自动去除 `/v1` 并支持自适应思考），GPT 系列走 OpenAI Responses，其余开放模型走 OpenAI Chat Completions。
- **多账号池与内容输出前无损回退**
  - 最多管理 20 个 Command Code 账号（API Key 由宿主凭据服务安全托管，页面绝不回显明文），支持拖拽排序、按账号配置订阅套餐档位（`Go` / `GOAT` / `Pro` / `Max 10×` / `Max 20×` / `Team Pro` / `MOAT` / `Pay-as-you-go`）。
  - 开启自动切换后，在尚未吐出正文/工具调用前遇到配额耗尽、限流或凭据失效时无缝切至下一可用账号，并自动接任该会话主力。
- **本地精确用量账本 + Studio 校准 + 完整用量看板**
  - 每次流式响应自动记录真实 Input / Output / Cache Read / Cache Write Token 与按官方费率估算的 USD 消耗，持久化至 `~/.dsh/cache/dsh-commandcode/usage-ledger.json`。
  - 支持按 **今天 / 7 天 / 30 天 / 90 天** 切换，提供 Token 构成 / 请求数 / 估算金额 3 种图表模式、缓存命中率、模型排行与 RFC 4180 CSV 导出。
  - 可在额度弹窗或账号卡片内随时点击「校准」，直接输入 Command Code Studio 中显示的 5 小时 / 周 / 月百分比及今日免费次数，后续请求实时累加；亦支持在高级设置中配置自定义兼容用量端点 URL。
- **零数据保留（ZDR）与全套控制台体验**
  - 一键开启 `x-cmd-zdr: 1`，仅路由至零数据保留上游供应商。
  - 7 标签可选侧边栏控制台（概览 / 用量看板 / 账号 / 模型 / 外观 / 高级设置 / 关于），双界面主题（DSH Native / Command Code Classic），5 种输入栏额度样式 + 边框开关，模型容量/思考预算自定义，以及不发送 API Key 的一键连通性探测。

## 安装

### 方式一：通过 DSH CLI 或 GitHub Release 安装（推荐）

```bash
dsh plugin add https://github.com/xinhang725-code/dsh-commandcode/releases/download/v0.1.1/dsh-commandcode-0.1.1.tgz
```

或在 DSH「设置 → 插件 → 本地安装」中选择 [GitHub Releases](https://github.com/xinhang725-code/dsh-commandcode/releases) 或仓库根目录的 `dsh-commandcode-0.1.1.tgz`。

### 方式二：无头 / 配置文件接入

参考 [`examples/headless.patch.yml`](examples/headless.patch.yml)，设置环境变量 `COMMAND_CODE_API_KEY`（或 `CMD_API_KEY`）即可无界面运行。

## 快速上手（使用免费模型）

1. 前往 [Command Code Studio](https://studio.commandcode.ai) 创建 API Key。
2. 在 DSH「设置 → Command Code → 账号」中添加该 Key（或设置环境变量 `COMMAND_CODE_API_KEY`）。
3. 在「概览」或「模型 → 免费模型」中打开 **启用免费通道**。
4. 在对话模型选择器中选择 `DSH Command Code Free` 下的 `:free` 模型即可零费率对话。

## 更多文档

- [高级设置与网络配置](docs/advanced.md)
- [本地精确账本、Studio 校准与用量看板](docs/usage-analytics.md)
- [开发、架构与验证](docs/development.md)
- [安全说明](SECURITY.md) | [更新日志](CHANGELOG.md) | [第三方许可声明](THIRD_PARTY_NOTICES.md)
