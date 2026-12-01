# dsh-commandcode

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

[简体中文](README.md) | English

A full-featured **Command Code** provider plugin for [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/dsh), built exclusively on the official [Command Code Provider API](https://commandcode.ai/docs/provider-api) (`https://api.commandcode.ai/provider/v1`).

> Architecture credit: UI surfaces, interaction design, and engineering patterns achieve 1-to-1 parity with the MIT-licensed [Duskriver/dsh-opencode-go](https://github.com/Duskriver/dsh-opencode-go), adapted cleanly for Command Code's official provider API without any CLI spoofing or undocumented endpoints.

## Key Features

- **First-Class Free Models (`:free`)**
  - Live discovery of Command Code zero-cost models (`recursive/flint-v1.0:free`, `stealth/glyph-cluster:free`, `$0`, up to **1,000 requests/day per account**).
  - Opt-in **Free channel** (`freeEnabled`, off by default) registers a dedicated `dsh-commandcode-free` route with green `Free` badges in model pickers and live UTC daily counter (`used / 1,000`) in the composer pill, sidebar quota card, and overview.
  - Reuses your saved Command Code API keys with automatic pre-output multi-account fallback and isolated passive cooldown (`60s–15m`) on rate limits.
- **Live 100+ Model Discovery & Smart Protocol Routing**
  - Fetches `GET /provider/v1/models` with `ETag` revalidation and disk caching (`~/.dsh/cache/dsh-commandcode/`), enriched with official list prices, MOAT wholesale tariffs, context tiers, input modalities, and DeepSeek V4/V4.1 weekday peak schedules (`01–04` & `06–10 UTC`, `2×`).
  - Routes automatically to Anthropic Messages (Claude / `/messages`-only models with adaptive thinking), OpenAI Responses (`gpt-*`), or OpenAI Chat Completions.
- **Multi-Account Pool & Pre-Output Failover**
  - Manage up to 20 Command Code accounts with host-managed secret storage, drag-to-reorder priority, per-account plan tiers (`Go`, `GOAT`, `Pro`, `Max 10×`, `Max 20×`, `Team Pro`, `MOAT`, `Pay-as-you-go`), and lossless pre-output fallback on quota, rate-limit, or credential rejection.
- **Local Precision Usage Ledger + Studio Calibration + Usage Dashboard**
  - Automatically records actual stream token usage and estimated USD spend in `~/.dsh/cache/dsh-commandcode/usage-ledger.json`.
  - Full interactive dashboard (`Today` / `7d` / `30d` / `90d`, Token breakdown / Requests / Estimated spend, cache hit rate, sticky model table, RFC 4180 CSV export).
  - Inline **Calibrate** controls let you align 5-hour, weekly, monthly percentages and daily Free count with Command Code Studio at any time, or point to an optional custom compatible `usageEndpointURL`.
- **Zero Data Retention (ZDR) & Full Console UI**
  - One-click `x-cmd-zdr: 1` toggle, 7-tab opt-in sidebar console, Native & Classic themes, 5 composer pill styles + border toggle, per-model context/output/thinking-budget overrides, and keyless `/models` connection probe.

## Installation

Install directly from the pinned GitHub Release tarball via DSH CLI:

```bash
dsh plugin add https://github.com/xinhang725-code/dsh-commandcode/releases/download/v0.1.0/dsh-commandcode-0.1.0.tgz
```

Or select `dsh-commandcode-0.1.0.tgz` from [GitHub Releases](https://github.com/xinhang725-code/dsh-commandcode/releases) inside DSH Settings → Plugins → Install from file.

For headless DSH deployments, see [`examples/headless.patch.yml`](examples/headless.patch.yml) and set `COMMAND_CODE_API_KEY` (or `CMD_API_KEY`).

## Documentation

- [Advanced Settings & Networking](docs/advanced.md)
- [Usage Ledger, Studio Calibration & Analytics](docs/usage-analytics.md)
- [Development & Verification](docs/development.md)
- [Security](SECURITY.md) | [Changelog](CHANGELOG.md) | [Third-Party Notices](THIRD_PARTY_NOTICES.md)
