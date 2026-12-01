# 开发、架构与验证

## 架构总览

- **Host 层 (`src/*.ts`)**
  - `src/contracts.ts`：浏览器安全契约、配置类型、账号规范与 Typert RPC 描述符（`commandCodeModels`、`commandCodeUsage`、`commandCodeAccounts`、`commandCodeAnalytics`）。
  - `src/commandcode-metadata.ts`：Command Code 105+ 模型公开价格、MOAT 批发价、上下文阶梯价、高峰倍率表与 `:free` 每日上限元数据。
  - `src/catalog.ts`：实时 `GET /provider/v1/models` 发现、ETag 缓存与三协议（Anthropic Messages / OpenAI Responses / OpenAI Chat Completions）自动路由。
  - `src/usage-ledger.ts`：原子持久化本地用量账本、窗口计算、Studio 校准、UTC 汇总报表与 CSV 导出。
  - `src/adapter.ts`、`src/accounts.ts`、`src/analytics.ts`、`src/transport.ts`、`src/free-channel.ts`：双路由适配器（`dsh-commandcode` + 可选 `dsh-commandcode-free`）、多账号故障转移、代理与 ZDR 传输层。
- **Client 层 (`src/client/**`)**
  - 全部样式通过 `--cc-*` 内部 CSS 变量驱动，遵循 WCAG 1.4.11 3:1 非文本对比度要求，不直接消费宿主 `--dsw-alias-*` 令牌，不使用 `!important`。
  - 通过 `scripts/build.mjs` 编译为 `lib/index.js`（Node ESM）与 `lib/client.js`（DSH 浏览器模块工厂 + Lightning CSS Modules 内联样式）。

## 常用脚本

```bash
npm run typecheck          # Host + Client 双 tsconfig 严格类型检查
npm run compile            # 构建 lib/（JS、DTS、vendor-licenses、build-info）
npm run check:hygiene      # 源码编码、LF、无尾随空格与 CSS 卫生门禁
npm test                   # Vitest 全量单测（Host + jsdom Client）
npm run check:dist         # 校验已提交 lib/ 与源码重建产物字节一致
npm run verify:installed   # 真实 Cordis Loader 安装冒烟测试
npm run pack:release       # 生成并校验单发行包 dsh-commandcode-0.1.0.tgz
npm run verify             # 一键执行全部验证门禁
```
