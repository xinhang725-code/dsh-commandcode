/** Live profile configuration, validation and settings presentation for Command Code. */
import z from '@deepseek-ai/schemastery'
import type {} from '@deepseek-ai/dsh-settings'
import { RetryPolicySchema, resolveRetryPolicy } from '@deepseek-ai/dsh-llm'
import { MAX_TIMER_DELAY_MS } from '@deepseek-ai/dsh-timeout'
import {
  DEFAULT_MAX_REQUEST_IMAGE_BYTES,
  DEFAULT_REQUEST_IMAGE_MAX_BYTES,
  DEFAULT_REQUEST_IMAGE_PIXEL_BUDGET,
  DEFAULT_BASE_URL,
  DEFAULT_FREE_BASE_URL,
  DEFAULT_USAGE_DISPLAY,
  USAGE_DISPLAY_MODES,
  DEFAULT_USAGE_PILL_STYLE,
  USAGE_PILL_STYLES,
  DEFAULT_USAGE_PILL_BORDER,
  DEFAULT_SHOW_MODEL_MULTIPLIER,
  LEGACY_USAGE_PILL_STYLE,
  resolveUsagePillAppearance,
  type UsagePillStyle,
  DEFAULT_CC_THEME,
  CC_THEMES,
  DEFAULT_CC_PLAN,
  CC_PLANS,
  ACCOUNT_REF_PATTERN,
  DEFAULT_ACCOUNT_REF,
  MAX_ACCOUNTS,
  MAX_THINKING_BUDGET_TOKENS,
  defaultCcRetryPolicy,
  type CommandCodeConfig,
  PROFILE_ENTRY_ID,
  assertProxyURL,
  assertAccounts,
} from './contracts.ts'
import type { Context } from '@deepseek-ai/cordis'

export type { CommandCodeConfig, CcModelLimit, CcModelLimits } from './contracts.ts'

/** Environment variable resolving the Command Code API key. */
export const DEFAULT_API_KEY_ENV = DEFAULT_ACCOUNT_REF

/** Successful refresh lifetime; failed refreshes retry sooner and explicit discovery revalidates immediately. */
export const DEFAULT_REFRESH_MINUTES = 60

/** Default maximum idle interval while a stream read is outstanding. */
export const DEFAULT_STREAM_IDLE_TIMEOUT_MS = 300_000

export const DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS = 60_000

export const DEFAULT_REQUEST_TIMEOUT_MS = 30 * 60_000

/** Runtime schema for {@link CommandCodeConfig}. */
const fields = {
  enabled: z.boolean().default(true),
  // Dedicated Free route is explicit opt-in (off by default, matching dsh-opencode-go).
  freeEnabled: z.boolean().default(false),
  // The console page is opt-in: a plugin install must not grow the sidebar.
  sidebarEntry: z.boolean().default(false),
  // Enforce Zero Data Retention (`x-cmd-zdr: 1` header) on Provider API requests.
  zdrEnabled: z.boolean().default(false),
  usageDisplay: z.union(USAGE_DISPLAY_MODES.map(mode => z.const(mode))).default(DEFAULT_USAGE_DISPLAY),
  showSidebarQuota: z.boolean().default(false),
  showModelMultiplier: z.boolean().default(DEFAULT_SHOW_MODEL_MULTIPLIER),
  usagePillStyle: z.union([...USAGE_PILL_STYLES, LEGACY_USAGE_PILL_STYLE].map(style => z.const(style)))
    .default(DEFAULT_USAGE_PILL_STYLE) as unknown as z<UsagePillStyle>,
  usagePillBorder: z.boolean().default(DEFAULT_USAGE_PILL_BORDER),
  appearanceTheme: z.union(CC_THEMES.map(theme => z.const(theme))).default(DEFAULT_CC_THEME),
  plan: z.union(CC_PLANS.map(plan => z.const(plan))).default(DEFAULT_CC_PLAN),
  modelVisibility: z.dict(z.boolean().required()).default({}),
  apiKeyEnv: z.string().role('credential-ref').pattern(ACCOUNT_REF_PATTERN).default(DEFAULT_API_KEY_ENV),
  accounts: z.union([z.const(null), z.array(z.object({
    id: z.string().required(), name: z.string().required(),
    apiKeyEnv: z.string().role('credential-ref').pattern(ACCOUNT_REF_PATTERN).required(),
    plan: z.union(CC_PLANS.map(plan => z.const(plan))),
  })).max(MAX_ACCOUNTS)]).default(null),
  autoSwitch: z.boolean().default(false),
  baseURL: z.string().default(DEFAULT_BASE_URL),
  freeBaseURL: z.string().default(DEFAULT_FREE_BASE_URL),
  usageEndpointURL: z.string().default(''),
  proxyURL: z.string().default(''),
  refreshMinutes: z.number().step(1).min(1).max(7 * 24 * 60).default(DEFAULT_REFRESH_MINUTES),
  streamIdleTimeoutMs: z.number().min(Number.MIN_VALUE).max(MAX_TIMER_DELAY_MS).default(DEFAULT_STREAM_IDLE_TIMEOUT_MS),
  requestPreparationTimeoutMs: z.number().step(1).min(1).max(MAX_TIMER_DELAY_MS).default(DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS),
  requestTimeoutMs: z.number().step(1).min(1).max(MAX_TIMER_DELAY_MS).default(DEFAULT_REQUEST_TIMEOUT_MS),
  retryPolicy: RetryPolicySchema.default(defaultCcRetryPolicy()),
  maxImages: z.number().step(1).min(1).max(Number.MAX_SAFE_INTEGER),
  maxRequestImageBytes: z.number().step(1).min(1).default(DEFAULT_MAX_REQUEST_IMAGE_BYTES),
  requestImagePixelBudget: z.number().step(1).min(1).default(DEFAULT_REQUEST_IMAGE_PIXEL_BUDGET),
  requestImageMaxBytes: z.number().step(1).min(1).default(DEFAULT_REQUEST_IMAGE_MAX_BYTES),
  modelLimits: z.dict(z.union([z.const(null), z.object({
    contextWindow: z.union([z.const(null), z.number().step(1).min(1).max(Number.MAX_SAFE_INTEGER)]),
    maxTokens: z.union([z.const(null), z.number().step(1).min(1).max(Number.MAX_SAFE_INTEGER)]),
    thinkingBudgets: z.union([z.const(null), z.array(z.number().step(1).min(1).max(MAX_THINKING_BUDGET_TOKENS).required()).max(16)]),
  })])).default({}),
}

/** Plain configuration values used by validation and direct adapter consumers. */
export const PlainConfig: z<CommandCodeConfig> = z.object(fields)

/** Derive defaults from the same schema used by persisted profile settings. */
export const DEFAULT_CONFIG: Readonly<CommandCodeConfig> = PlainConfig()

/** Fill omitted profile fields and normalize legacy pill settings. */
export function normalizeConfig(value: Partial<CommandCodeConfig> = {}): CommandCodeConfig {
  const config = PlainConfig({ ...DEFAULT_CONFIG, ...value })
  const rawStyle = (value as { usagePillStyle?: unknown }).usagePillStyle
  const pill = rawStyle === LEGACY_USAGE_PILL_STYLE
    ? resolveUsagePillAppearance(rawStyle, value.usagePillBorder, Object.hasOwn(value, 'usagePillBorder'))
    : { style: config.usagePillStyle, border: config.usagePillBorder }
  return {
    ...config,
    usagePillStyle: pill.style,
    usagePillBorder: pill.border,
  }
}

/** The Loader retains these references when profile fields change. */
export type LiveConfig = { [K in keyof CommandCodeConfig]-?: { get(): CommandCodeConfig[K] } }

export const Config = z.object(Object.fromEntries(
  Object.entries(fields).map(([key, schema]) => [key, schema.volatile()]),
)) as z<Partial<CommandCodeConfig>, LiveConfig>

/** Keep the Loader's references: reparsing them would detach live updates. */
export function readConfig(config: LiveConfig): CommandCodeConfig {
  const value = Object.fromEntries((Object.keys(fields) as Array<keyof CommandCodeConfig>)
    .map(key => [key, config[key].get()])) as unknown as CommandCodeConfig
  const pill = (value.usagePillStyle as string) === LEGACY_USAGE_PILL_STYLE
    ? resolveUsagePillAppearance(value.usagePillStyle, value.usagePillBorder, false)
    : { style: value.usagePillStyle, border: value.usagePillBorder }
  return {
    ...value,
    usagePillStyle: pill.style,
    usagePillBorder: pill.border,
  }
}

function diagnosticBaseURL(raw: string): string {
  try {
    const url = new URL(raw)
    url.username = ''
    url.password = ''
    url.search = ''
    url.hash = ''
    return url.href
  } catch {
    return raw.includes('@') ? '[redacted URL]' : raw
  }
}

/** Accept only an http(s) URL without embedded credentials, query or fragment. */
export function assertBaseURL(raw: string, field: 'baseURL' | 'freeBaseURL' | 'usageEndpointURL' = 'baseURL'): string {
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    throw new Error(`llm-commandcode: ${field} "${diagnosticBaseURL(raw)}" is not a valid URL`)
  }
  if (url.username || url.password) {
    throw new Error(`llm-commandcode: ${field} must not embed credentials; remove the user:password@ part`)
  }
  const display = diagnosticBaseURL(raw)
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`llm-commandcode: ${field} "${display}" must be http or https`)
  }
  if (url.search.length > 0 || url.hash.length > 0) {
    throw new Error(`llm-commandcode: ${field} "${display}" must not carry a query or fragment`)
  }
  return url.toString().replace(/\/+$/, '')
}

/** Accept blank (uses local precision ledger) or a valid credential-free http(s) URL. */
export function assertOptionalUsageEndpointURL(raw: string | undefined): string {
  const trimmed = raw?.trim() ?? ''
  if (!trimmed) return ''
  return assertBaseURL(trimmed, 'usageEndpointURL')
}

export function assertApiKeyEnv(raw: string): void {
  if (!ACCOUNT_REF_PATTERN.test(raw)) {
    throw new Error(`llm-commandcode: apiKeyEnv "${raw}" must be an environment variable name ([A-Za-z_][A-Za-z0-9_]*)`)
  }
}

export function validateCcConfig(value: CommandCodeConfig): void {
  assertBaseURL(value.baseURL)
  assertBaseURL(value.freeBaseURL, 'freeBaseURL')
  assertOptionalUsageEndpointURL(value.usageEndpointURL)
  assertProxyURL(value.proxyURL)
  assertApiKeyEnv(value.apiKeyEnv)
  assertAccounts(value.accounts, value.apiKeyEnv)
  if (value.retryPolicy !== undefined) {
    resolveRetryPolicy(value.retryPolicy, 'llm-commandcode.retryPolicy')
  }
}

/** DSH profile forms edit the plugin's live Config fields directly. */
export function installHostSettings(ctx: Context): void {
  ctx.inject(['settings'], settingsCtx => {
    settingsCtx.effect(() => settingsCtx.settings.configure({ auto: false }, ctx.fiber))
    let migrating = false
    const migrateSavedProfile = (): void => {
      if (migrating || !settingsCtx.settings.writable) return
      const row = settingsCtx.settings.describe().find(entry => entry.ns === PROFILE_ENTRY_ID)
      const user = row?.user as { usagePillStyle?: unknown; usagePillBorder?: unknown } | undefined
      if (!user) return
      const ops: Array<{ op: 'set'; path: string[]; value: unknown }> = []
      if (user.usagePillStyle === LEGACY_USAGE_PILL_STYLE) {
        const pill = resolveUsagePillAppearance(user.usagePillStyle, user.usagePillBorder, Object.hasOwn(user, 'usagePillBorder'))
        ops.push({ op: 'set', path: ['usagePillStyle'], value: pill.style })
        if (!Object.hasOwn(user, 'usagePillBorder')) {
          ops.push({ op: 'set', path: ['usagePillBorder'], value: pill.border })
        }
      }
      if (!ops.length) return
      migrating = true
      void settingsCtx.settings.mutate(PROFILE_ENTRY_ID, ops, row!.revision)
        .catch(() => { ctx.logger.warn('llm-commandcode: could not save migrated profile settings') })
        .finally(() => { migrating = false })
    }
    settingsCtx.on('settings/document-updated', ns => { if (ns === PROFILE_ENTRY_ID) migrateSavedProfile() })
    migrateSavedProfile()
  })
  ctx.on('internal/config', function (_raw, next) {
    const value = next()
    if (this !== ctx.fiber) return value
    const raw = value as { apiKeyEnv?: unknown; usagePillStyle?: unknown; usagePillBorder?: unknown }
    if (typeof raw.apiKeyEnv === 'string') assertApiKeyEnv(raw.apiKeyEnv)
    validateCcConfig(PlainConfig(value))
    let migrated = value as Record<string, unknown>
    if (raw.usagePillStyle === LEGACY_USAGE_PILL_STYLE) {
      const pill = resolveUsagePillAppearance(raw.usagePillStyle, raw.usagePillBorder, Object.hasOwn(raw, 'usagePillBorder'))
      migrated = { ...migrated, usagePillStyle: pill.style, usagePillBorder: pill.border }
    }
    return migrated
  })
}
