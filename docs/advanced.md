# 高级设置与网络配置

本文档说明 `dsh-commandcode` 的高级连接、隐私、重试与图像预算参数。仅「高级设置」页中的连接/超时/重试/图片字段需要点击 **保存**；概览、账号、模型与外观页的所有修改均即时生效。

## 网关与端点

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| `baseURL` | `https://api.commandcode.ai/provider/v1` | 主通道 Provider API 地址。官方网关会自动根据模型 `supported_endpoints` 选择 `/chat/completions`、`/responses` 或 `/messages`（Anthropic 协议自动移除末尾 `/v1`）。 |
| `freeBaseURL` | `https://api.commandcode.ai/provider/v1` | 免费通道（`dsh-commandcode-free`）目录发现与调用地址，仅暴露 `:free` 或全项零费率模型。 |
| `usageEndpointURL` | 空 | 可选的外部兼容用量 JSON 端点（`http://` 或 `https://`，禁止内嵌凭据、查询参数或片段）。留空时默认使用本机精确账本。 |
| `proxyURL` | 空 | 支持 `http://`、`https://` 与 `socks5://` 代理，统一覆盖推理流、模型目录拉取与连通性探测。 |

## 零数据保留（ZDR）

- `zdrEnabled`（默认 `false`）：开启后，所有推理请求均附带请求头 `x-cmd-zdr: 1`，要求 Command Code 仅路由至零数据保留上游供应商。
- 当所选模型暂时没有符合 ZDR 条件的供应商时，Command Code 会返回 HTTP `422`（`cmd_zdr_no_providers`），插件将其分类为非重试错误并直接提示用户，不会静默降级。

## 缓存、超时与重试

- `refreshMinutes`（默认 `60`，范围 `1–10080`）：模型目录缓存时间。打开设置页或点击「刷新」会跳过缓存立即检查（支持 `ETag` 304）。
- `streamIdleTimeoutMs`（默认 `120000`）：流式响应两次事件间的最长静默时间。
- `requestPreparationTimeoutMs`（默认 `15000`）：路由发现、凭据解析与图像预处理阶段超时。
- `requestTimeoutMs`（默认 `300000`）：单次请求总超时（包含多账号回退）。
- `retryPolicy`：支持 `normal`（默认最多重试 `5` 次，退避上限 `30000 ms`）与 `always`（持续重试直至成功或手动取消）。

## 图像载荷上限

Command Code Provider API 单请求体上限为 **32 MiB**（超限返回 HTTP `413 request_too_large`）。插件默认预算如下：

- `maxRequestImageBytes`：`20971520`（20 MiB，留足 JSON 与对话历史空间）
- `requestImagePixelBudget`：`4194304`（2048 × 2048）
- `requestImageMaxBytes`：`1048576`（1 MiB 目标编码体积）
- `maxImages`：默认继承宿主基础配置，超出时最早图片降级为文本占位。

## 无凭据连通性探测

点击「测试连接」会使用当前草稿中的 `baseURL`、`freeBaseURL` 与 `proxyURL` 发起无凭据 `GET /models` 请求（不发送任何 API Key），返回延迟毫秒数与发现的模型数量，方便在保存前验证代理或网关是否可达。
