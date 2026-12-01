# Changelog

All notable changes to `dsh-commandcode` are documented in this file.

## [0.1.1] - 2026-12-01

### Added
- Register Command Code (`dsh-commandcode`) and, when enabled, Command Code Free (`dsh-commandcode-free`) in DSH's configurable-provider directory (`ctx.llm.registerConfigurableProviders`) using the live Cordis Loader entry id (`ctx.fiber.entry?.options.id ?? 'commandcode'`), so Command Code appears directly inside DSH **Settings → Models (`设置 → 模型`)** with live API key status indicators.
- Register the official `settings.models.provider-card` keyed slot inside **Settings → Models** to surface live route / plan / Free channel status and provide a one-click button to jump straight into the full **Command Code** settings section.

### Fixed
- Align `ctx.llm.registerModelDiscovery(settingsNs, ...)` with the live Loader entry namespace instead of the static plugin name `'llm-commandcode'`.

## [0.1.0] - 2026-11-30

### Added
- Full Command Code Provider API integration (`https://api.commandcode.ai/provider/v1`) supporting Anthropic Messages, OpenAI Responses, and OpenAI Chat Completions auto-routing.
- First-class Free model support (`dsh-commandcode-free`, opt-in via `freeEnabled`), discovering zero-cost `:free` models (`recursive/flint-v1.0:free`, `stealth/glyph-cluster:free`) with 1,000 req/day UTC tracking, green `Free` picker badges, and multi-account cooldown/failover.
- Official catalog enrichment for 105+ Command Code models, including list prices, MOAT wholesale prices, context tiers, reasoning efforts, input modalities, and DeepSeek weekday peak UTC schedules (`2×`).
- Local precision usage ledger (`~/.dsh/cache/dsh-commandcode/usage-ledger.json`) with 5h/weekly/monthly window tracking, UTC daily free counter, manual Studio calibration, optional custom `usageEndpointURL`, interactive analytics dashboard (`Today`/`7d`/`30d`/`90d`), and RFC 4180 CSV export.
- Multi-account management (up to 20 accounts) with drag-to-reorder priority, per-account Command Code plan selection (`Go`, `GOAT`, `Pro`, `Max 10×`, `Max 20×`, `Team Pro`, `MOAT`, `Pay-as-you-go`), session account switcher, and pre-output automatic failover.
- Zero Data Retention (`x-cmd-zdr: 1`) toggle, 7-tab opt-in sidebar console, Native & Classic themes, 5 composer pill styles + border toggle, sidebar quota card, per-model capacity & thinking budget overrides, and keyless `/models` connection probe.
