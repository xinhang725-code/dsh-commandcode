# Security Policy

## API Keys & Credentials

- API keys are never stored in plugin configuration files, diagnostics exports, or browser state. All keys are stored through the DeepSeek Harness host credential service (`ctx.remote.credentials`) or read from environment variables (`COMMAND_CODE_API_KEY` / `CMD_API_KEY`).
- Error messages, transport diagnostics, proxy URLs, and the About page's Markdown diagnostics summary redact bearer tokens, query strings, paths, and proxy credentials before displaying or copying.

## Official API & Compliance

- `dsh-commandcode` communicates strictly with documented Command Code Provider API endpoints (`https://api.commandcode.ai/provider/v1`) or an administrator-configured `baseURL` / `freeBaseURL` / `usageEndpointURL`.
- Requests identify DeepSeek Harness honestly via standard attribution headers (`User-Agent: deepseek-harness/...`). This plugin does not spoof third-party CLI user agents, mimic runtimes, or probe undocumented private endpoints.

## Zero Data Retention (ZDR)

- Enabling `zdrEnabled` sends `x-cmd-zdr: 1` on inference requests so Command Code restricts routing to zero-data-retention upstream providers and fails closed (`422 cmd_zdr_no_providers`) if none are available.

## Reporting a Vulnerability

Please report security issues privately through the repository issue tracker or maintainer contact rather than posting live API keys or exploit payloads publicly.
