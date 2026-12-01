/** Browser-safe configuration, account metadata and RPC wire contracts for Command Code. */
import type { RemoteResult, TypertRemoteContribution } from '@deepseek-ai/dsh-typert-protocol'
import { parsePricingMultipliers, validReleaseDate, type PriceMultiplier } from './pricing.ts'

export { validReleaseDate, type PriceMultiplier }

/** Public DSH route and the private SDK transport have separate identities. */
export const PROVIDER_ID = 'dsh-commandcode'

export const DISPLAY_NAME = 'DSH Command Code'

export const FREE_PROVIDER_ID = 'dsh-commandcode-free'

export const FREE_DISPLAY_NAME = 'DSH Command Code Free'

export type ModelSource = 'main' | 'free'

/** Main keeps its bare model ID keys; Free owns a separate settings namespace. */
export function modelSettingsKey(model: { id: string; source?: ModelSource }): string {
  return model.source === 'free' ? `${FREE_PROVIDER_ID}/${model.id}` : model.id
}

export const SDK_PROVIDER_ID = 'commandcode'

/** Official Command Code Provider API base URL (OpenAI Chat Completions, Responses & /models). */
export const DEFAULT_BASE_URL = 'https://api.commandcode.ai/provider/v1'

/** Official Free models discovery & inference base URL (shares the official Provider API). */
export const DEFAULT_FREE_BASE_URL = 'https://api.commandcode.ai/provider/v1'

/** Daily per-account free request cap published by Command Code for :free models. */
export const FREE_DAILY_REQUEST_LIMIT = 1000

/** Shared by Host validation and the browser form; never echo proxy credentials. */
export function assertProxyURL(raw: string | undefined): string {
  const value = raw?.trim() ?? ''
  if (!value) return ''
  let url: URL
  try { url = new URL(value) }
  catch { throw new Error('Command Code: proxy address must be a valid URL') }
  if (!['http:', 'https:', 'socks5:'].includes(url.protocol)) {
    throw new Error('Command Code: proxy address must use http://, https:// or socks5://')
  }
  if (!url.hostname || url.port === '0' || (url.pathname !== '' && url.pathname !== '/') || url.search || url.hash) {
    throw new Error('Command Code: proxy address must contain a host and optional port, without a path, query or fragment')
  }
  try { decodeURIComponent(url.username); decodeURIComponent(url.password) }
  catch { throw new Error('Command Code: proxy credentials contain invalid URL encoding') }
  return url.href
}

/** Usage visibility shared by the Host schema and the browser settings. */
export const USAGE_DISPLAY_MODES = ['auto', 'always', 'off'] as const

export type UsageDisplayMode = typeof USAGE_DISPLAY_MODES[number]

export const DEFAULT_USAGE_DISPLAY: UsageDisplayMode = 'auto'

export const USAGE_PILL_STYLES = ['badge', 'concentric', 'fill', 'bars', 'rings'] as const

export type UsagePillStyle = typeof USAGE_PILL_STYLES[number]

export const DEFAULT_USAGE_PILL_STYLE: UsagePillStyle = 'badge'

export const DEFAULT_USAGE_PILL_BORDER = true

/** Default visibility of per-model quota multipliers in the conversation model selector. */
export const DEFAULT_SHOW_MODEL_MULTIPLIER = true

export const LEGACY_USAGE_PILL_STYLE = 'plain' as const

/** Resolve stored pill style and border flag, migrating legacy `'plain'` to borderless `'badge'`. */
export function resolveUsagePillAppearance(
  style: unknown,
  border: unknown,
  hasExplicitBorder = border !== undefined,
): { style: UsagePillStyle; border: boolean } {
  if (style === LEGACY_USAGE_PILL_STYLE) {
    return {
      style: DEFAULT_USAGE_PILL_STYLE,
      border: hasExplicitBorder && typeof border === 'boolean' ? border : false,
    }
  }
  const resolvedStyle = (USAGE_PILL_STYLES as readonly string[]).includes(String(style))
    ? (style as UsagePillStyle)
    : DEFAULT_USAGE_PILL_STYLE
  return {
    style: resolvedStyle,
    border: typeof border === 'boolean' ? border : DEFAULT_USAGE_PILL_BORDER,
  }
}

/** Global plugin appearance, shared by Host validation and browser settings. */
export const CC_THEMES = ['native', 'classic'] as const

export type CcTheme = typeof CC_THEMES[number]

export const DEFAULT_CC_THEME: CcTheme = 'native'

/**
 * Command Code subscription & billing tiers used to translate quota windows and
 * per-model monthly allowances into call/token estimates.
 */
export const CC_PLANS = ['goat', 'pro', 'max-10x', 'max-20x', 'team-pro', 'moat', 'payg', 'go'] as const

export type CcPlan = typeof CC_PLANS[number]

export const DEFAULT_CC_PLAN: CcPlan = 'goat'

export type CcPlanMonthlyUsage = Partial<Record<CcPlan, number>>

/** Client-safe account metadata. Secrets stay in the host credential service. */
export type CcAccount = {
  id: string
  name: string
  apiKeyEnv: string
  /** Optional display-only subscription tier used to convert quota percentages into call/token estimates. */
  plan?: CcPlan
}

/** Resolve one account's display-only Command Code tier, falling back to the profile default. */
export function accountPlanOf(account: Pick<CcAccount, 'plan'> | undefined, fallback: CcPlan = DEFAULT_CC_PLAN): CcPlan {
  return account?.plan && CC_PLANS.includes(account.plan) ? account.plan : fallback
}

export const MAX_ACCOUNTS = 20

export const MAX_THINKING_BUDGET_TOKENS = 1_000_000

export const ACCOUNT_REF_PREFIX = 'DSH_COMMANDCODE_ACCOUNT_'

export const DEFAULT_ACCOUNT_REF = 'COMMAND_CODE_API_KEY'

/** A credential reference is a bare environment variable name, never empty or decorated. */
export const ACCOUNT_REF_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/

export interface AccountSettings {
  apiKeyEnv?: string
  /** Omission/null preserves legacy credentials; an explicit empty list removes all accounts. */
  accounts?: readonly CcAccount[] | null
  autoSwitch?: boolean
  plan?: CcPlan
}

export function accountRefOf(settings: AccountSettings): string {
  return settings.apiKeyEnv || DEFAULT_ACCOUNT_REF
}

/** Promote one account while preserving every other account's relative order. */
export function moveAccountFirst(accounts: readonly CcAccount[], ref: string): readonly CcAccount[] {
  const index = accounts.findIndex(account => account.apiKeyEnv === ref)
  return index <= 0 ? accounts : [accounts[index]!, ...accounts.slice(0, index), ...accounts.slice(index + 1)]
}

/** Read legacy selections as the first account until the host persists their order. */
export function accountsOf(settings: AccountSettings): readonly CcAccount[] {
  const ref = accountRefOf(settings)
  if (settings.accounts?.length === 0) return []
  const accounts = settings.accounts ?? []
  return accounts.some(account => account.apiKeyEnv === ref) ? moveAccountFirst(accounts, ref) : [
    { id: `legacy:${ref}`, name: '', apiKeyEnv: ref }, ...accounts,
  ]
}

export function assertAccounts(accounts: readonly CcAccount[] | null | undefined, selectedRef?: string): void {
  if (accounts == null) return
  if (!Array.isArray(accounts) || accounts.length > MAX_ACCOUNTS
    || accounts.length === MAX_ACCOUNTS && selectedRef && !accounts.some(account => account.apiKeyEnv === selectedRef)) {
    throw new Error(`Command Code supports at most ${MAX_ACCOUNTS} accounts, including the selected reference`)
  }
  const ids = new Set<string>()
  const refs = new Set<string>()
  for (const account of accounts) {
    if (!account || typeof account.id !== 'string' || !account.id || account.id.length > 128
      || account.id.startsWith('legacy:') && account.id !== `legacy:${account.apiKeyEnv}`
      || typeof account.name !== 'string' || (!account.name.trim() && account.id !== `legacy:${account.apiKeyEnv}`) || account.name.length > 80
      || typeof account.apiKeyEnv !== 'string' || !ACCOUNT_REF_PATTERN.test(account.apiKeyEnv)
      || (account.plan !== undefined && !CC_PLANS.includes(account.plan))
      || ids.has(account.id) || refs.has(account.apiKeyEnv)) throw new Error('Invalid or duplicate Command Code account')
    ids.add(account.id)
    refs.add(account.apiKeyEnv)
  }
}

/** Safe UI notice for a successful request using a fallback account. */
export interface CcAccountSwitch {
  fromRef: string
  toRef: string
  reason: 'quota' | 'rate-limit' | 'credential'
  at: number
}

export const SETTINGS_NAMESPACE = 'llm-commandcode'

/** Loader profile entry id this plugin ships in `cordis.patch.yml`. */
export const PROFILE_ENTRY_ID = 'commandcode'

export interface CcModelLimit {
  /** Context window in tokens, overriding what the catalog advertised. */
  contextWindow?: number | null
  /** Output cap per request, overriding what the catalog advertised. */
  maxTokens?: number | null
  /** Additional selectable thinking budgets, in tokens; null keeps the standard presets. */
  thinkingBudgets?: number[] | null
}

/** Per-model capacities; a null entry selects both original catalog values. */
export type CcModelLimits = Record<string, CcModelLimit | null>

/** Browser-safe retry-policy vocabulary mirroring `@deepseek-ai/dsh-llm`. */
export const RETRY_MODES = ['normal', 'always'] as const

export type RetryMode = typeof RETRY_MODES[number]

export const DEFAULT_RETRY_MODE: RetryMode = 'normal'

export const DEFAULT_RETRY_MAX_RETRIES = 5

export const DEFAULT_RETRY_INITIAL_DELAY_MS = 500

export const DEFAULT_RETRY_MAX_DELAY_MS = 30_000

export const DEFAULT_RETRY_JITTER_RATIO = 0.1

export const DEFAULT_RETRYABLE_CODES = ['EMPTY_RESPONSE', 'RATE_LIMIT', 'SERVER', 'TIMEOUT', 'TRANSPORT'] as const

export interface CcRetryBackoffConfig {
  initialDelayMs?: number
  maxDelayMs?: number
  jitterRatio?: number
}

export type CcRetryPolicyConfig =
  | {
    mode: 'normal'
    maxRetries?: number
    retryableCodes?: string[]
    backoff?: CcRetryBackoffConfig
  }
  | {
    mode: 'always'
    backoff?: CcRetryBackoffConfig
  }

export function defaultCcRetryPolicy(): CcRetryPolicyConfig {
  return {
    mode: DEFAULT_RETRY_MODE,
    maxRetries: DEFAULT_RETRY_MAX_RETRIES,
    retryableCodes: [...DEFAULT_RETRYABLE_CODES],
    backoff: {
      initialDelayMs: DEFAULT_RETRY_INITIAL_DELAY_MS,
      maxDelayMs: DEFAULT_RETRY_MAX_DELAY_MS,
      jitterRatio: DEFAULT_RETRY_JITTER_RATIO,
    },
  }
}

export interface ResolvedCcRetryFields {
  mode: RetryMode
  maxRetries: number
  initialDelayMs: number
  maxDelayMs: number
  jitterRatio: number
  retryableCodes: string[]
}

export function resolveCcRetryFields(policy?: CcRetryPolicyConfig): ResolvedCcRetryFields {
  const mode: RetryMode = policy?.mode === 'always' ? 'always' : DEFAULT_RETRY_MODE
  const maxRetries = policy?.mode === 'normal' && typeof policy.maxRetries === 'number'
    ? policy.maxRetries
    : DEFAULT_RETRY_MAX_RETRIES
  const retryableCodes = policy?.mode === 'normal' && Array.isArray(policy.retryableCodes)
    ? [...policy.retryableCodes]
    : [...DEFAULT_RETRYABLE_CODES]
  return {
    mode,
    maxRetries,
    initialDelayMs: policy?.backoff?.initialDelayMs ?? DEFAULT_RETRY_INITIAL_DELAY_MS,
    maxDelayMs: policy?.backoff?.maxDelayMs ?? DEFAULT_RETRY_MAX_DELAY_MS,
    jitterRatio: policy?.backoff?.jitterRatio ?? DEFAULT_RETRY_JITTER_RATIO,
    retryableCodes,
  }
}

export function mergeCcRetryPolicy(
  base: CcRetryPolicyConfig | undefined,
  patch: { mode?: RetryMode; maxRetries?: number; maxDelayMs?: number; retryableCodes?: readonly string[] },
): CcRetryPolicyConfig {
  const resolved = resolveCcRetryFields(base)
  const mode = patch.mode ?? resolved.mode
  const backoff: CcRetryBackoffConfig = {
    initialDelayMs: resolved.initialDelayMs,
    maxDelayMs: patch.maxDelayMs ?? resolved.maxDelayMs,
    jitterRatio: resolved.jitterRatio,
  }
  if (mode === 'always') return { mode: 'always', backoff }
  return {
    mode: 'normal',
    maxRetries: patch.maxRetries ?? resolved.maxRetries,
    retryableCodes: patch.retryableCodes ? [...patch.retryableCodes] : resolved.retryableCodes,
    backoff,
  }
}

/** Runtime configuration for one plugin mount. */
export interface CommandCodeConfig {
  /** Master switch for both routes. */
  enabled: boolean
  /**
   * Explicit opt-in for the dedicated Free model route (`dsh-commandcode-free`).
   * Off by default to match dsh-opencode-go; enabling exposes `:free` and zero-cost
   * Command Code models under their own provider route immediately.
   */
  freeEnabled: boolean
  /** Opt-in sidebar row and 7-tab Command Code console page. */
  sidebarEntry: boolean
  /** Enforce Zero Data Retention (`x-cmd-zdr: 1` header) on requests. */
  zdrEnabled: boolean
  /** Usage pill visibility; auto follows the selected Command Code routes. */
  usageDisplay: UsageDisplayMode
  /** Show quota card in the sidebar independently of the selected conversation model. */
  showSidebarQuota: boolean
  /** Show per-model quota consumption multipliers / Free badges in the conversation model picker. */
  showModelMultiplier: boolean
  /** Appearance of the conversation input's quota trigger. */
  usagePillStyle: UsagePillStyle
  /** Draw an outer border and background frame around the conversation input's quota trigger. */
  usagePillBorder: boolean
  /** Global plugin appearance theme. */
  appearanceTheme: CcTheme
  /** Active Command Code subscription tier for per-model quota estimation and window caps. */
  plan: CcPlan
  /** Per-model picker switches; absent entries default to enabled unless deprecated. */
  modelVisibility?: Record<string, boolean>
  /** Legacy credential reference, kept in sync with the first/current account. */
  apiKeyEnv: string
  /** The first account is current; subsequent accounts are tried in order. */
  accounts?: CcAccount[] | null
  /** Try other saved accounts on quota/rate-limit/credential rejection before any content is emitted. */
  autoSwitch?: boolean
  /** Provider API base URL (default: https://api.commandcode.ai/provider/v1). */
  baseURL: string
  /** Free channel base URL (default: https://api.commandcode.ai/provider/v1). */
  freeBaseURL: string
  /** Optional custom compatible usage JSON endpoint URL; blank uses the local precision ledger. */
  usageEndpointURL: string
  /** Optional HTTP(S) or SOCKS5 proxy; blank uses the default network transport. */
  proxyURL: string
  /** Request/picker cache lifetime in minutes; explicit discovery bypasses it. */
  refreshMinutes: number
  /** Largest idle gap between stream events before the request fails. */
  streamIdleTimeoutMs: number
  /** Bound discovery and each attempt's credential/image preparation. */
  requestPreparationTimeoutMs?: number
  /** Whole dispatch deadline, including discovery and account fallback. */
  requestTimeoutMs?: number
  /** Host-executed request retry policy (`dsh-llm-retry`). */
  retryPolicy?: CcRetryPolicyConfig
  /** Optional retained image occurrence cap per request. */
  maxImages?: number | null
  /** Request-level bound on base64-encoded image payload, in bytes (Command Code API cap is 32 MiB). */
  maxRequestImageBytes: number
  /** Total-pixel budget for one request image. */
  requestImagePixelBudget: number
  /** Raw encoded-byte target for one request image before base64 expansion. */
  requestImageMaxBytes: number
  /** Per-model capacity overrides; an absent field inherits the catalog value. */
  modelLimits: CcModelLimits
}

export type CommandCodeSettings = Partial<CommandCodeConfig>

export interface CcModel {
  id: string
  source?: ModelSource
  name?: string
  contextWindow?: number
  maxTokens?: number
  /** Token budget controls available to this model, including their catalog bounds. */
  reasoningBudget?: ThinkingBudgetRange
  deprecated?: boolean
  releaseDate?: string
  /** Input modalities declared or inferred from official Command Code metadata. */
  inputModalities?: readonly InputModality[]
  /** List tariff in USD per 1M tokens. */
  price?: CcModelPrice
  /** Optional MOAT wholesale tariff in USD per 1M tokens when discounted. */
  moatPrice?: CcModelPrice
  /** Per-plan monthly dollar allowance (Go, GOAT, Pro, Max 10x, Max 20x, Team Pro). */
  planMonthlyUsage?: CcPlanMonthlyUsage
  /** Minimum subscription tier that serves this model in plan credits. */
  minPlan?: CcPlan
  /** Free daily request limit (e.g. 1000 req/day for :free models). */
  freeDailyLimit?: number
  /** Time/date multiplier schedule (e.g. DeepSeek 2x peak UTC schedule). */
  pricingMultipliers?: readonly PriceMultiplier[]
  /** Supported endpoints reported by `/provider/v1/models`. */
  supportedEndpoints?: readonly string[]
  /** Advertised by the gateway but lacking a usable protocol and capability configuration. */
  configurationMissing?: boolean
}

export interface CcModelPrice {
  input: number
  output: number
  cacheRead: number
  cacheWrite: number
  tiers?: readonly CcModelPriceTier[]
  multipliers?: boolean
}

export interface CcModelPriceTier {
  inputTokensAbove: number
  input: number
  output: number
  cacheRead: number
  cacheWrite: number
}

export interface ThinkingBudgetRange {
  min: number
  max: number
}

const PRICE_RATES = ['input', 'output', 'cacheRead', 'cacheWrite'] as const

function priceRate(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : undefined
}

function parseCcModelPrice(value: unknown): CcModelPrice | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined
  const row = value as Record<string, unknown>
  const rates = PRICE_RATES.map(key => priceRate(row[key]))
  if (rates.some(rate => rate === undefined)) return undefined
  const price: CcModelPrice = { input: rates[0]!, output: rates[1]!, cacheRead: rates[2]!, cacheWrite: rates[3]! }
  if (row.multipliers === true) price.multipliers = true
  if (Array.isArray(row.tiers) && row.tiers.length > 0) {
    const tiers: CcModelPriceTier[] = []
    for (const entry of row.tiers) {
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return price
      const tier = entry as Record<string, unknown>
      const tierRates = PRICE_RATES.map(key => priceRate(tier[key]))
      const threshold = tier.inputTokensAbove
      if (tierRates.some(rate => rate === undefined)
        || typeof threshold !== 'number' || !Number.isSafeInteger(threshold) || threshold <= 0) return price
      tiers.push({ inputTokensAbove: threshold, input: tierRates[0]!, output: tierRates[1]!,
        cacheRead: tierRates[2]!, cacheWrite: tierRates[3]! })
    }
    price.tiers = tiers
  }
  return price
}

export function parseCcPlanMonthlyUsage(value: unknown): CcPlanMonthlyUsage | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined
  const row = value as Record<string, unknown>
  const parsed: CcPlanMonthlyUsage = {}
  let count = 0
  for (const plan of CC_PLANS) {
    const limit = row[plan]
    if (limit === undefined) continue
    if (typeof limit !== 'number' || !Number.isFinite(limit) || limit <= 0) return undefined
    parsed[plan] = limit
    count += 1
  }
  return count > 0 ? parsed : undefined
}

export const INPUT_MODALITIES = ['text', 'image', 'audio', 'video', 'pdf'] as const

export type InputModality = typeof INPUT_MODALITIES[number]

export function normalizeInputModalities(value: unknown): readonly InputModality[] | undefined {
  if (!Array.isArray(value)) return undefined
  const declared = new Set(value
    .filter((item): item is string => typeof item === 'string')
    .map(item => item.trim().toLowerCase().split(';')[0]!)
    .map(item => item.startsWith('image/') ? 'image' : item.startsWith('audio/') ? 'audio'
      : item.startsWith('video/') ? 'video' : item === 'application/pdf' ? 'pdf'
        : item.startsWith('text/') ? 'text' : item))
  const ordered = INPUT_MODALITIES.filter(modality => declared.has(modality))
  return ordered.length === 0 ? undefined : ordered
}

export interface CcCatalogSourceStatus {
  readonly updatedAt?: number
  readonly error?: string
  readonly warning?: string
}

export interface CcModelCatalog {
  readonly models: readonly CcModel[]
  readonly stale: boolean
  readonly error?: string
  readonly sources?: { readonly main: CcCatalogSourceStatus; readonly free: CcCatalogSourceStatus }
}

export function isModelEnabled(
  model: Pick<CcModel, 'id' | 'source' | 'deprecated' | 'configurationMissing'>,
  modelVisibility?: Readonly<Record<string, boolean>>,
): boolean {
  if (model.configurationMissing) return false
  const key = modelSettingsKey(model)
  const enabled = modelVisibility && Object.hasOwn(modelVisibility, key) ? modelVisibility[key] : undefined
  return typeof enabled === 'boolean' ? enabled : !model.deprecated
}

export function isNewModel(model: CcModel, now = Date.now()): boolean {
  if (model.deprecated || !validReleaseDate(model.releaseDate)) return false
  const days = Math.floor(now / 86_400_000) - Date.parse(model.releaseDate) / 86_400_000
  return days >= 0 && days < 7
}

export function sortModels(models: readonly CcModel[], now = Date.now()): CcModel[] {
  const rank = (model: CcModel): number => model.deprecated ? 2 : isNewModel(model, now) ? 0 : 1
  return [...models].sort((a, b) => rank(a) - rank(b)
    || (isNewModel(a, now) && isNewModel(b, now) ? b.releaseDate!.localeCompare(a.releaseDate!) : 0))
}

export function parseCcModels(value: unknown): CcModel[] {
  if (!Array.isArray(value)) throw new Error('Invalid Command Code model list')
  return value.map((entry: unknown) => {
    if (!entry || typeof entry !== 'object') throw new Error('Invalid Command Code model')
    const row = entry as Record<string, unknown>
    if (typeof row.id !== 'string' || !row.id) throw new Error('Missing Command Code model id')
    const model: CcModel = { id: row.id }
    if (row.source !== undefined) {
      if (row.source !== 'main' && row.source !== 'free') throw new Error('Invalid Command Code model source')
      model.source = row.source
    }
    if (typeof row.name === 'string') model.name = row.name
    for (const key of ['contextWindow', 'maxTokens', 'freeDailyLimit'] as const) {
      if (typeof row[key] === 'number' && Number.isSafeInteger(row[key]) && row[key] > 0) model[key] = row[key]
    }
    if (row.reasoningBudget !== null && typeof row.reasoningBudget === 'object') {
      const { min, max } = row.reasoningBudget as Record<string, unknown>
      if (typeof min === 'number' && Number.isSafeInteger(min) && min > 0
        && typeof max === 'number' && Number.isSafeInteger(max) && max >= min) model.reasoningBudget = { min, max }
    }
    if (typeof row.deprecated === 'boolean') model.deprecated = row.deprecated
    if (typeof row.configurationMissing === 'boolean') model.configurationMissing = row.configurationMissing
    if (validReleaseDate(row.releaseDate)) model.releaseDate = row.releaseDate
    const modalities = normalizeInputModalities(row.inputModalities)
    if (modalities !== undefined) model.inputModalities = modalities
    const price = parseCcModelPrice(row.price)
    if (price !== undefined) model.price = price
    const moatPrice = parseCcModelPrice(row.moatPrice)
    if (moatPrice !== undefined) model.moatPrice = moatPrice
    const planMonthlyUsage = parseCcPlanMonthlyUsage(row.planMonthlyUsage)
    if (planMonthlyUsage !== undefined) model.planMonthlyUsage = planMonthlyUsage
    if (typeof row.minPlan === 'string' && CC_PLANS.includes(row.minPlan as CcPlan)) model.minPlan = row.minPlan as CcPlan
    if (Array.isArray(row.supportedEndpoints) && row.supportedEndpoints.every(item => typeof item === 'string')) {
      model.supportedEndpoints = [...row.supportedEndpoints]
    }
    if (row.pricingMultipliers !== undefined) {
      try {
        const parsed = parsePricingMultipliers(row.pricingMultipliers)
        if (parsed.length > 0) model.pricingMultipliers = parsed
      } catch { /* Multiplier schedules are display-only; drop malformed entries without failing the model. */ }
    }
    return model
  })
}

export function parseCcModelCatalog(value: unknown): CcModelCatalog {
  if (!value || typeof value !== 'object') throw new Error('Invalid Command Code model catalog')
  const catalog = value as Record<string, unknown>
  if (typeof catalog.stale !== 'boolean' || (catalog.error !== undefined && typeof catalog.error !== 'string')) {
    throw new Error('Invalid Command Code model catalog status')
  }
  return {
    models: parseCcModels(catalog.models), stale: catalog.stale,
    ...(catalog.error === undefined ? {} : { error: catalog.error as string }),
    ...(catalog.sources === undefined ? {} : { sources: parseSources(catalog.sources) }),
  }
}

function parseSources(value: unknown): NonNullable<CcModelCatalog['sources']> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid Command Code catalog sources')
  const sources = value as Record<string, unknown>
  const parse = (item: unknown): CcCatalogSourceStatus => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) throw new Error('Invalid Command Code catalog source status')
    const source = item as Record<string, unknown>
    if (source.updatedAt !== undefined && (typeof source.updatedAt !== 'number'
      || !Number.isSafeInteger(source.updatedAt) || source.updatedAt < 0 || source.updatedAt > 8_640_000_000_000_000)) {
      throw new Error('Invalid Command Code catalog source timestamp')
    }
    if (source.error !== undefined && typeof source.error !== 'string') throw new Error('Invalid Command Code catalog source error')
    if (source.warning !== undefined && typeof source.warning !== 'string') throw new Error('Invalid Command Code catalog source warning')
    return {
      ...(source.updatedAt === undefined ? {} : { updatedAt: source.updatedAt as number }),
      ...(source.error === undefined ? {} : { error: source.error as string }),
      ...(source.warning === undefined ? {} : { warning: source.warning as string }),
    }
  }
  return { main: parse(sources.main), free: parse(sources.free) }
}

/** Input to the safe keyless gateway connectivity probe. */
export interface ConnectionProbeInput {
  baseURL?: string
  freeBaseURL?: string
  proxyURL?: string
  includeFree?: boolean
}

export interface ProbeEndpointResult {
  readonly ok: boolean
  readonly url?: string
  readonly status?: number
  readonly latencyMs: number
  readonly modelCount?: number
  readonly error?: string
}

export interface ConnectionProbeResult {
  readonly main: ProbeEndpointResult
  readonly free?: ProbeEndpointResult
}

export function parseConnectionProbeInput(value: unknown): ConnectionProbeInput {
  if (value === undefined || value === null) return {}
  if (typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid connection probe input')
  const row = value as Record<string, unknown>
  const allowed = ['baseURL', 'freeBaseURL', 'proxyURL', 'includeFree']
  if (Object.keys(row).some(key => !allowed.includes(key))) throw new Error('Invalid connection probe input')
  const result: ConnectionProbeInput = {}
  for (const key of ['baseURL', 'freeBaseURL', 'proxyURL'] as const) {
    if (row[key] !== undefined) {
      if (typeof row[key] !== 'string' || row[key].length > 2048) throw new Error(`Invalid probe ${key}`)
      result[key] = row[key]
    }
  }
  if (row.includeFree !== undefined) {
    if (typeof row.includeFree !== 'boolean') throw new Error('Invalid probe includeFree')
    result.includeFree = row.includeFree
  }
  return result
}

function parseProbeEndpointResult(value: unknown): ProbeEndpointResult {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid probe endpoint result')
  const row = value as Record<string, unknown>
  if (typeof row.ok !== 'boolean' || typeof row.latencyMs !== 'number'
    || !Number.isSafeInteger(row.latencyMs) || row.latencyMs < 0) {
    throw new Error('Invalid probe endpoint result')
  }
  if (row.url !== undefined && (typeof row.url !== 'string' || row.url.length > 2048)) throw new Error('Invalid probe url')
  if (row.status !== undefined && (typeof row.status !== 'number' || !Number.isSafeInteger(row.status) || row.status <= 0)) {
    throw new Error('Invalid probe status')
  }
  if (row.modelCount !== undefined && (typeof row.modelCount !== 'number' || !Number.isSafeInteger(row.modelCount) || row.modelCount < 0)) {
    throw new Error('Invalid probe modelCount')
  }
  if (row.error !== undefined && (typeof row.error !== 'string' || row.error.length > 1024)) throw new Error('Invalid probe error')
  return {
    ok: row.ok,
    latencyMs: row.latencyMs,
    ...(row.url === undefined ? {} : { url: row.url }),
    ...(row.status === undefined ? {} : { status: row.status }),
    ...(row.modelCount === undefined ? {} : { modelCount: row.modelCount }),
    ...(row.error === undefined ? {} : { error: row.error }),
  }
}

export function parseConnectionProbeResult(value: unknown): ConnectionProbeResult {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid connection probe result')
  const row = value as Record<string, unknown>
  return {
    main: parseProbeEndpointResult(row.main),
    ...(row.free === undefined ? {} : { free: parseProbeEndpointResult(row.free) }),
  }
}

declare module '@deepseek-ai/dsh-typert-protocol' {
  interface TypertRemoteNamespaceMap {
    commandCodeModels: {
      read(): Promise<RemoteResult<CcModelCatalog>>
      probe(input: ConnectionProbeInput): Promise<RemoteResult<ConnectionProbeResult>>
    }
  }
}

const codec = { mode: 'strict' as const, typeSymbol: 'dsh-commandcode#CcModelCatalog',
  schema: { parse: parseCcModelCatalog }, create: () => ({ parse: parseCcModelCatalog }) }

const probeInputCodec = { mode: 'strict' as const, typeSymbol: 'dsh-commandcode#ConnectionProbeInput',
  schema: { parse: parseConnectionProbeInput }, create: () => ({ parse: parseConnectionProbeInput }) }

const probeResultCodec = { mode: 'strict' as const, typeSymbol: 'dsh-commandcode#ConnectionProbeResult',
  schema: { parse: parseConnectionProbeResult }, create: () => ({ parse: parseConnectionProbeResult }) }

export const modelsRemote: TypertRemoteContribution = {
  package: 'dsh-commandcode',
  descriptors: [{ id: 'dsh-commandcode#commandCodeModels/read', service: 'commandCodeModels',
    namespace: 'commandCodeModels', method: 'read', invocation: { kind: 'direct' }, parameters: [], result: codec },
  { id: 'dsh-commandcode#commandCodeModels/probe', service: 'commandCodeModels',
    namespace: 'commandCodeModels', method: 'probe', invocation: { kind: 'direct' },
    parameters: [{ name: 'input', wire: 'input', source: 'json', codec: probeInputCodec }], result: probeResultCodec }],
}

export interface UsageWindow {
  status: 'ok' | 'rate-limited'
  percent: number
  resetsAt: string
}

export interface FreeDailyUsage {
  status: 'ok' | 'rate-limited'
  used: number
  limit: number
  resetsAt: string
}

export interface CcUsage {
  /** Opaque Host identity for this endpoint/account; never a credential or its hash. */
  source?: string
  /** Whether metrics come from the local Host ledger or a configured custom usage endpoint. */
  dataSource?: 'ledger' | 'custom'
  /** Last manual Studio calibration timestamp (Unix ms), when applied. */
  calibratedAt?: number
  lastSwitch?: CcAccountSwitch
  rolling: UsageWindow
  weekly: UsageWindow
  monthly: UsageWindow
  /** Per-account UTC daily counter for `:free` models (1,000 req/day). */
  freeDaily?: FreeDailyUsage
}

export interface UsageCalibrationInput {
  ref: string
  rollingPercent?: number
  weeklyPercent?: number
  monthlyPercent?: number
  freeDailyUsed?: number
  resetWindows?: boolean
}

export function parseAccountSwitch(value: unknown): CcAccountSwitch {
  const notice = value as Partial<CcAccountSwitch> | null
  if (!notice || typeof notice.fromRef !== 'string' || typeof notice.toRef !== 'string'
    || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(notice.fromRef) || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(notice.toRef)
    || (notice.reason !== 'quota' && notice.reason !== 'rate-limit' && notice.reason !== 'credential')
    || typeof notice.at !== 'number' || !Number.isSafeInteger(notice.at) || notice.at < 0
    || notice.at > 8_640_000_000_000_000) throw new Error('Invalid account switch notice')
  return { fromRef: notice.fromRef, toRef: notice.toRef, reason: notice.reason, at: notice.at }
}

export function parseCcUsage(value: unknown): CcUsage {
  if (!value || typeof value !== 'object') throw new Error('Invalid Command Code usage response')
  const source = value as Record<string, unknown>
  const result = {} as CcUsage
  if (source.source !== undefined) {
    if (typeof source.source !== 'string' || source.source.length === 0 || source.source.length > 128) {
      throw new Error('Invalid Command Code usage source')
    }
    result.source = source.source
  }
  if (source.dataSource !== undefined) {
    if (source.dataSource !== 'ledger' && source.dataSource !== 'custom') {
      throw new Error('Invalid Command Code usage dataSource')
    }
    result.dataSource = source.dataSource
  }
  if (source.calibratedAt !== undefined) {
    if (typeof source.calibratedAt !== 'number' || !Number.isSafeInteger(source.calibratedAt) || source.calibratedAt < 0) {
      throw new Error('Invalid Command Code usage calibratedAt')
    }
    result.calibratedAt = source.calibratedAt
  }
  if (source.lastSwitch !== undefined) {
    result.lastSwitch = parseAccountSwitch(source.lastSwitch)
  }
  for (const key of ['rolling', 'weekly', 'monthly'] as const) {
    const row = source[key] as Partial<UsageWindow> | undefined
    if (!row || (row.status !== 'ok' && row.status !== 'rate-limited')
      || typeof row.percent !== 'number' || !Number.isFinite(row.percent) || row.percent < 0 || row.percent > 100
      || typeof row.resetsAt !== 'string' || !Number.isFinite(Date.parse(row.resetsAt))) {
      throw new Error('Invalid Command Code usage response')
    }
    result[key] = { status: row.status, percent: row.percent, resetsAt: row.resetsAt }
  }
  if (source.freeDaily !== undefined) {
    const row = source.freeDaily as Partial<FreeDailyUsage> | null
    if (!row || typeof row !== 'object'
      || (row.status !== 'ok' && row.status !== 'rate-limited')
      || typeof row.used !== 'number' || !Number.isSafeInteger(row.used) || row.used < 0
      || typeof row.limit !== 'number' || !Number.isSafeInteger(row.limit) || row.limit <= 0
      || typeof row.resetsAt !== 'string' || !Number.isFinite(Date.parse(row.resetsAt))) {
      throw new Error('Invalid Command Code freeDaily usage')
    }
    result.freeDaily = { status: row.status, used: row.used, limit: row.limit, resetsAt: row.resetsAt }
  }
  return result
}

const parseRef = (value: unknown): string => {
  if (typeof value !== 'string' || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(value)) throw new Error('Invalid account reference')
  return value
}

export function parseUsageCalibrationInput(value: unknown): UsageCalibrationInput {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid usage calibration input')
  const row = value as Record<string, unknown>
  const allowed = ['ref', 'rollingPercent', 'weeklyPercent', 'monthlyPercent', 'freeDailyUsed', 'resetWindows']
  if (Object.keys(row).some(key => !allowed.includes(key))) throw new Error('Invalid usage calibration input')
  const result: UsageCalibrationInput = { ref: parseRef(row.ref) }
  for (const key of ['rollingPercent', 'weeklyPercent', 'monthlyPercent'] as const) {
    if (row[key] !== undefined) {
      if (typeof row[key] !== 'number' || !Number.isFinite(row[key]) || row[key] < 0 || row[key] > 100) {
        throw new Error(`Invalid calibration ${key}`)
      }
      result[key] = row[key]
    }
  }
  if (row.freeDailyUsed !== undefined) {
    if (typeof row.freeDailyUsed !== 'number' || !Number.isSafeInteger(row.freeDailyUsed) || row.freeDailyUsed < 0 || row.freeDailyUsed > 1_000_000) {
      throw new Error('Invalid calibration freeDailyUsed')
    }
    result.freeDailyUsed = row.freeDailyUsed
  }
  if (row.resetWindows !== undefined) {
    if (typeof row.resetWindows !== 'boolean') throw new Error('Invalid calibration resetWindows')
    result.resetWindows = row.resetWindows
  }
  return result
}

declare module '@deepseek-ai/dsh-typert-protocol' {
  interface RemoteErrorDetailsMap {
    'commandcode/usage-unavailable': {
      readonly retryable: boolean
      readonly retainPrevious: boolean
      readonly source?: string
      readonly lastSwitch?: CcAccountSwitch
    }
  }
  interface TypertRemoteNamespaceMap {
    commandCodeUsage: {
      read(): Promise<RemoteResult<CcUsage>>
      readAccount(ref: string): Promise<RemoteResult<CcUsage>>
      calibrate(input: UsageCalibrationInput): Promise<RemoteResult<CcUsage>>
    }
  }
}

const usageCodec = {
  mode: 'strict' as const, typeSymbol: 'dsh-commandcode#CcUsage',
  schema: { parse: parseCcUsage }, create: () => ({ parse: parseCcUsage }),
}

const refCodec = { mode: 'strict' as const, typeSymbol: 'dsh-commandcode#AccountRef',
  schema: { parse: parseRef }, create: () => ({ parse: parseRef }) }

const calibrationCodec = { mode: 'strict' as const, typeSymbol: 'dsh-commandcode#UsageCalibrationInput',
  schema: { parse: parseUsageCalibrationInput }, create: () => ({ parse: parseUsageCalibrationInput }) }

export const usageRemote: TypertRemoteContribution = {
  package: 'dsh-commandcode',
  descriptors: [{
    id: 'dsh-commandcode#commandCodeUsage/read',
    service: 'commandCodeUsage', namespace: 'commandCodeUsage', method: 'read',
    invocation: { kind: 'direct' }, parameters: [],
    result: usageCodec,
  }, {
    id: 'dsh-commandcode#commandCodeUsage/readAccount',
    service: 'commandCodeUsage', namespace: 'commandCodeUsage', method: 'readAccount',
    invocation: { kind: 'direct' }, parameters: [{ name: 'ref', wire: 'ref', source: 'json', codec: refCodec }],
    result: usageCodec,
  }, {
    id: 'dsh-commandcode#commandCodeUsage/calibrate',
    service: 'commandCodeUsage', namespace: 'commandCodeUsage', method: 'calibrate',
    invocation: { kind: 'direct' }, parameters: [{ name: 'input', wire: 'input', source: 'json', codec: calibrationCodec }],
    result: usageCodec,
  }],
}

export type AccountCommand =
  | { kind: 'add'; id: string; name: string; key: string; plan?: CcPlan }
  | { kind: 'remove'; ref: string }
  | { kind: 'select'; ref: string }
  | { kind: 'rename'; ref: string; name: string }
  | { kind: 'replace-key'; ref: string; key: string }
  | { kind: 'move'; ref: string; toIndex: number }
  | { kind: 'auto-switch'; value: boolean }
  | { kind: 'set-plan'; ref: string; plan: CcPlan }

export function parseAccountCommand(value: unknown): AccountCommand {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid account command')
  const row = value as Record<string, unknown>
  const fields: Record<string, string[]> = {
    add: ['kind', 'id', 'name', 'key'], remove: ['kind', 'ref'], select: ['kind', 'ref'],
    rename: ['kind', 'ref', 'name'], 'replace-key': ['kind', 'ref', 'key'],
    move: ['kind', 'ref', 'toIndex'], 'auto-switch': ['kind', 'value'],
    'set-plan': ['kind', 'ref', 'plan'],
  }
  const optionalFields: Partial<Record<string, string[]>> = {
    add: ['plan'],
  }
  if (typeof row.kind !== 'string' || !Object.hasOwn(fields, row.kind)
    || Object.keys(row).some(key => !fields[row.kind as string]!.includes(key) && !(optionalFields[row.kind as string]?.includes(key) ?? false))
    || fields[row.kind]!.some(key => !Object.hasOwn(row, key))) throw new Error('Invalid account command')
  if ('ref' in row && (typeof row.ref !== 'string' || !ACCOUNT_REF_PATTERN.test(row.ref))) throw new Error('Invalid account reference')
  if ('name' in row && (typeof row.name !== 'string' || !row.name.trim() || row.name.trim().length > 80)) throw new Error('Invalid account name')
  if ('key' in row && (typeof row.key !== 'string' || !row.key.trim())) throw new Error('Missing account credential')
  if (row.kind === 'add' && (typeof row.id !== 'string' || !/^[a-f0-9]{32}$/.test(row.id))) throw new Error('Invalid account operation ID')
  if (row.kind === 'add' && row.plan !== undefined && (typeof row.plan !== 'string' || !CC_PLANS.includes(row.plan as CcPlan))) throw new Error('Invalid account plan')
  if (row.kind === 'move' && (!Number.isInteger(row.toIndex) || (row.toIndex as number) < 0)) throw new Error('Invalid account position')
  if (row.kind === 'auto-switch' && typeof row.value !== 'boolean') throw new Error('Invalid account switch')
  if (row.kind === 'set-plan' && (typeof row.plan !== 'string' || !CC_PLANS.includes(row.plan as CcPlan))) throw new Error('Invalid account plan')
  return { ...row } as AccountCommand
}

function parseResult(value: unknown): SettingsWriteResult {
  if (value !== 'applied' && value !== 'rejected' && value !== 'unknown') throw new Error('Invalid account command result')
  return value
}

declare module '@deepseek-ai/dsh-typert-protocol' {
  interface TypertRemoteNamespaceMap {
    commandCodeAccounts: {
      execute(command: AccountCommand): Promise<RemoteResult<SettingsWriteResult>>
      readSession(sessionId: string): Promise<RemoteResult<CcSessionAccount>>
      selectSession(sessionId: string, ref: string): Promise<RemoteResult<CcSessionAccount>>
    }
  }
}

export interface CcSessionAccount {
  ref: string
  notice?: CcAccountSwitch
}

function parseSessionId(value: unknown): string {
  if (typeof value !== 'string' || value.length === 0 || value.length > 512) throw new Error('Invalid session ID')
  return value
}

function parseSessionAccount(value: unknown): CcSessionAccount {
  if (value === null || typeof value !== 'object') throw new Error('Invalid session account')
  const { ref, notice } = value as Record<string, unknown>
  return { ref: parseRef(ref), ...(notice === undefined ? {} : { notice: parseAccountSwitch(notice) }) }
}

const sessionIdCodec = { mode: 'strict' as const, typeSymbol: 'dsh-commandcode#SessionId',
  schema: { parse: parseSessionId }, create: () => ({ parse: parseSessionId }) }

const sessionAccountCodec = { mode: 'strict' as const, typeSymbol: 'dsh-commandcode#SessionAccount',
  schema: { parse: parseSessionAccount }, create: () => ({ parse: parseSessionAccount }) }

const sessionParameter = { name: 'sessionId', wire: 'sessionId', source: 'json' as const, codec: sessionIdCodec }

const commandCodec = { mode: 'strict' as const, typeSymbol: 'dsh-commandcode#AccountCommand',
  schema: { parse: parseAccountCommand }, create: () => ({ parse: parseAccountCommand }) }

const resultCodec = { mode: 'strict' as const, typeSymbol: 'dsh-commandcode#AccountCommandResult',
  schema: { parse: parseResult }, create: () => ({ parse: parseResult }) }

export const accountsRemote: TypertRemoteContribution = {
  package: 'dsh-commandcode', descriptors: [{ id: 'dsh-commandcode#commandCodeAccounts/execute',
    service: 'commandCodeAccounts', namespace: 'commandCodeAccounts', method: 'execute', invocation: { kind: 'direct' },
    parameters: [{ name: 'command', wire: 'command', source: 'json', codec: commandCodec }], result: resultCodec }, {
    id: 'dsh-commandcode#commandCodeAccounts/readSession',
    service: 'commandCodeAccounts', namespace: 'commandCodeAccounts', method: 'readSession', invocation: { kind: 'direct' },
    parameters: [sessionParameter], result: sessionAccountCodec,
  }, {
    id: 'dsh-commandcode#commandCodeAccounts/selectSession',
    service: 'commandCodeAccounts', namespace: 'commandCodeAccounts', method: 'selectSession', invocation: { kind: 'direct' },
    parameters: [sessionParameter, { name: 'ref', wire: 'ref', source: 'json', codec: refCodec }], result: sessionAccountCodec,
  }],
}

export type SettingsWriteResult = 'applied' | 'rejected' | 'unknown'

export type AnalyticsRange = 'today' | '7d' | '30d' | '90d'

export interface AnalyticsQuery {
  accountRef: string
  range: AnalyticsRange
  refresh?: boolean
}

/** Exact nonnegative integers on the wire; one USD is 100,000,000 micro cents. */
export interface AnalyticsTotals {
  requests: string
  inputTokens: string
  outputTokens: string
  cacheReadTokens: string
  cacheWrite5mTokens: string
  cacheWrite1hTokens: string
  cacheWriteTokens: string
  tokens: string
  costMicroCents: string
}

export interface AnalyticsModelRow extends AnalyticsTotals { provider: string; model: string }

export interface AnalyticsDayRow extends AnalyticsTotals { day: string }

export interface AnalyticsReport {
  accountRef: string
  /** Opaque account, credential and network identity; contains no credential material. */
  source: string
  generatedAt: number
  period: AnalyticsRange
  range: { from: number; to: number }
  timeZone: 'UTC'
  totals: AnalyticsTotals
  byModel: AnalyticsModelRow[]
  byDay: AnalyticsDayRow[]
}

export interface AnalyticsExport { filename: string; csv: string }

export type AnalyticsFailureReason = 'invalid-query' | 'unknown-account' | 'missing-credential'
  | 'credential-unavailable' | 'unsupported-gateway' | 'invalid-proxy' | 'permission-denied'
  | 'upstream' | 'network' | 'timeout' | 'invalid-response'

const ANALYTICS_RANGES: readonly AnalyticsRange[] = ['today', '7d', '30d', '90d']

const ANALYTICS_TOTAL_FIELDS = ['requests', 'inputTokens', 'outputTokens', 'cacheReadTokens',
  'cacheWrite5mTokens', 'cacheWrite1hTokens', 'cacheWriteTokens', 'tokens', 'costMicroCents'] as const

function object(value: unknown, field: string): Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid analytics ' + field)
  return value as Record<string, unknown>
}

function integer(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0 || value > 8_640_000_000_000_000) {
    throw new Error('Invalid analytics ' + field)
  }
  return value
}

function text(value: unknown, field: string, max = 128): string {
  if (typeof value !== 'string' || value.length === 0 || value.length > max || /[\u0000-\u001f\u007f]/.test(value)) {
    throw new Error('Invalid analytics ' + field)
  }
  return value
}

export function parseAnalyticsQuery(value: unknown): AnalyticsQuery {
  const row = object(value, 'query')
  const accountRef = parseRef(row.accountRef)
  if (!ANALYTICS_RANGES.includes(row.range as AnalyticsRange)) throw new Error('Invalid analytics range')
  if (row.refresh !== undefined && typeof row.refresh !== 'boolean') throw new Error('Invalid analytics refresh')
  return { accountRef, range: row.range as AnalyticsRange, ...(row.refresh === undefined ? {} : { refresh: row.refresh }) }
}

function analyticsTotals(value: unknown): AnalyticsTotals {
  const row = object(value, 'totals')
  const totals = {} as AnalyticsTotals
  for (const field of ANALYTICS_TOTAL_FIELDS) {
    if (typeof row[field] !== 'string' || !/^(?:0|[1-9]\d*)$/.test(row[field] as string)) {
      throw new Error('Invalid analytics ' + field)
    }
    totals[field] = row[field] as string
  }
  return totals
}

export function parseAnalyticsReport(value: unknown): AnalyticsReport {
  const row = object(value, 'report')
  const range = object(row.range, 'range')
  const from = integer(range.from, 'range.from'), to = integer(range.to, 'range.to')
  if (from > to || row.timeZone !== 'UTC' || !ANALYTICS_RANGES.includes(row.period as AnalyticsRange)
    || !Array.isArray(row.byModel) || !Array.isArray(row.byDay)) {
    throw new Error('Invalid analytics report')
  }
  return {
    accountRef: parseRef(row.accountRef), source: text(row.source, 'source'),
    generatedAt: integer(row.generatedAt, 'generatedAt'), period: row.period as AnalyticsRange,
    range: { from, to }, timeZone: 'UTC', totals: analyticsTotals(row.totals),
    byModel: row.byModel.map(entry => {
      const model = object(entry, 'model')
      return { provider: text(model.provider, 'provider', 1024), model: text(model.model, 'model', 1024), ...analyticsTotals(model) }
    }),
    byDay: row.byDay.map(entry => {
      const day = object(entry, 'day')
      if (!validReleaseDate(day.day)) throw new Error('Invalid analytics day')
      return { day: day.day, ...analyticsTotals(day) }
    }),
  }
}

export function parseAnalyticsExport(value: unknown): AnalyticsExport {
  const row = object(value, 'export')
  const filename = text(row.filename, 'filename', 256)
  if (!/^[A-Za-z0-9_.-]+\.csv$/.test(filename) || typeof row.csv !== 'string') throw new Error('Invalid analytics export')
  return { filename, csv: row.csv }
}

declare module '@deepseek-ai/dsh-typert-protocol' {
  interface RemoteErrorDetailsMap {
    'commandcode/analytics-unavailable': {
      readonly reason: AnalyticsFailureReason
      readonly retryable: boolean
      readonly retainPrevious?: boolean
      readonly source?: string
    }
  }
  interface TypertRemoteNamespaceMap {
    commandCodeAnalytics: {
      read(query: AnalyticsQuery, signal?: AbortSignal): Promise<RemoteResult<AnalyticsReport>>
      exportCsv(query: AnalyticsQuery, signal?: AbortSignal): Promise<RemoteResult<AnalyticsExport>>
    }
  }
}

const queryCodec = {
  mode: 'strict' as const,
  typeSymbol: 'dsh-commandcode#AnalyticsQuery',
  schema: { parse: parseAnalyticsQuery },
  create: () => ({ parse: parseAnalyticsQuery }),
}

const reportCodec = {
  mode: 'strict' as const,
  typeSymbol: 'dsh-commandcode#AnalyticsReport',
  schema: { parse: parseAnalyticsReport },
  create: () => ({ parse: parseAnalyticsReport }),
}

const exportCodec = {
  mode: 'strict' as const,
  typeSymbol: 'dsh-commandcode#AnalyticsExport',
  schema: { parse: parseAnalyticsExport },
  create: () => ({ parse: parseAnalyticsExport }),
}

export const analyticsRemote: TypertRemoteContribution = {
  package: 'dsh-commandcode',
  descriptors: [{
    id: 'dsh-commandcode#commandCodeAnalytics/read',
    service: 'commandCodeAnalytics',
    namespace: 'commandCodeAnalytics',
    method: 'read',
    invocation: { kind: 'direct' },
    parameters: [{ name: 'query', wire: 'query', source: 'json', codec: queryCodec }],
    cancellation: { parameter: 'signal' },
    result: reportCodec,
  }, {
    id: 'dsh-commandcode#commandCodeAnalytics/exportCsv',
    service: 'commandCodeAnalytics', namespace: 'commandCodeAnalytics', method: 'exportCsv',
    invocation: { kind: 'direct' },
    parameters: [{ name: 'query', wire: 'query', source: 'json', codec: queryCodec }],
    cancellation: { parameter: 'signal' }, result: exportCodec,
  }],
}

/** A registry owns one contribution per package; mount all plugin endpoints together. */
export const ccRemote: TypertRemoteContribution = {
  package: 'dsh-commandcode',
  descriptors: [...usageRemote.descriptors, ...modelsRemote.descriptors, ...accountsRemote.descriptors, ...analyticsRemote.descriptors],
}

/** Default image budgets, staying well inside Command Code's 32 MiB Provider API request cap. */
export const DEFAULT_MAX_REQUEST_IMAGE_BYTES = 20 * 1024 * 1024

export const DEFAULT_REQUEST_IMAGE_PIXEL_BUDGET = 2048 * 2048

export const DEFAULT_REQUEST_IMAGE_MAX_BYTES = 1024 * 1024
