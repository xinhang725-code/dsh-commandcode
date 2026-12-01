/** Command Code model discovery, protocol routing, metadata enrichment and disk caching. */
import * as anthropicMessagesApi from 'commandcode-pi-ai/api/anthropic-messages'
import * as openAICompletionsApi from 'commandcode-pi-ai/api/openai-completions'
import * as openAIResponsesApi from 'commandcode-pi-ai/api/openai-responses'
import { getSupportedThinkingLevels, createProvider } from 'commandcode-pi-ai'
import { LlmError, attributionHeaders, type LlmDiscoveredModel } from '@deepseek-ai/dsh-llm'
import type {
  Api,
  Model,
  ModelThinkingLevel,
  ThinkingBudgets,
  ThinkingLevelMap,
  Provider,
} from './sdk-types.ts'
import {
  type ThinkingBudgetRange,
  normalizeInputModalities,
  validReleaseDate,
  type CcModel,
  type CcModelPrice,
  parseCcPlanMonthlyUsage,
  DEFAULT_BASE_URL,
  type CommandCodeConfig,
  DEFAULT_FREE_BASE_URL,
  FREE_DISPLAY_NAME,
  FREE_PROVIDER_ID,
  FREE_DAILY_REQUEST_LIMIT,
  type ModelSource,
  type CcCatalogSourceStatus,
  sortModels,
  type CcModelCatalog,
  DISPLAY_NAME,
  SDK_PROVIDER_ID,
  MAX_THINKING_BUDGET_TOKENS,
  assertProxyURL,
  type ConnectionProbeInput,
  type ConnectionProbeResult,
  type ProbeEndpointResult,
  type InputModality,
} from './contracts.ts'
import { isFreeModelId, lookupCommandCodeMetadata } from './commandcode-metadata.ts'
import { randomUUID } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { mkdir, rename, rm, stat, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { diagnosticURL, fetchJsonResponse, transportFailure, type ProxyTransport } from './transport.ts'
import { assertBaseURL } from './config.ts'
import { readModelCost } from './pricing.ts'
import type { Context } from '@deepseek-ai/cordis'
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol'

export const THINKING_LEVELS: readonly ModelThinkingLevel[] = ['off', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max']

export const NATIVE_THINKING_FLAGS: ReadonlySet<string> = new Set(['deepseek', 'zai', 'qwen', 'qwen-chat-template'])

const BUDGET_PRESETS = { minimal: 1024, low: 2048, medium: 8192, high: 16384 } as const

const FALLBACK_CONTEXT_WINDOW = 131_072
const FALLBACK_MAX_TOKENS = 32_768

/**
 * Claude models from Opus 4.6, Sonnet 4.6, Haiku 5 and Fable 5 onward require
 * `{ type: "adaptive" }` with `output_config.effort` on Command Code `/messages`.
 */
const ADAPTIVE_THINKING = /(opus[-.](4[-.]6|4[-.]7|4[-.]8|5)|sonnet[-.](4[-.]6|5)|fable[-.]5|haiku[-.]5|mythos[-.]5)/i

export function supportsThinkingBudget(api: Api, compat: Model<Api>['compat']): boolean {
  const options = compat as { forceAdaptiveThinking?: boolean; thinkingTokenBudgetField?: string; supportsThinkingTokenBudget?: boolean } | undefined
  return api === 'anthropic-messages'
    ? options?.forceAdaptiveThinking !== true
    : api === 'openai-completions' && Boolean(options?.thinkingTokenBudgetField || options?.supportsThinkingTokenBudget)
}

export function reasoningBudgetRange(model: Model<Api>): ThinkingBudgetRange | undefined {
  if (!model.reasoning || !model.reasoningBudget) return undefined
  const max = Math.min(model.reasoningBudget.max, model.maxTokens - 1024)
  return max >= model.reasoningBudget.min ? { min: model.reasoningBudget.min, max } : undefined
}

export function unsupportedThinkingLevels(): ThinkingLevelMap {
  return Object.fromEntries(THINKING_LEVELS.map(level => [level, null]))
}

function ignoredBudgetReason(model: Model<Api>, tokens: number, range: ThinkingBudgetRange | undefined): string {
  const value = Number.isFinite(tokens) ? String(tokens) : 'non-numeric'
  if (tokens > MAX_THINKING_BUDGET_TOKENS) {
    return `configured thinking budget ${value} is ignored: it exceeds the ${MAX_THINKING_BUDGET_TOKENS}-token cap`
  }
  if (range === undefined) {
    return `configured thinking budget ${value} is ignored: model "${model.id}" exposes no usable numeric thinking budget`
  }
  return `configured thinking budget ${value} is ignored: model "${model.id}" accepts ${range.min}-${range.max} tokens`
}

export function reasoningChoices(model: Model<Api>, onWarning?: (reason: string) => void): readonly { id: string; name: string }[] {
  if (!model.reasoning) {
    for (const tokens of new Set(model.reasoningBudgetPresets ?? [])) {
      onWarning?.(`configured thinking budget ${Number.isFinite(tokens) ? String(tokens) : 'non-numeric'} is ignored: model "${model.id}" exposes no reasoning controls`)
    }
    return []
  }
  const range = reasoningBudgetRange(model)
  const valid = (tokens: number): boolean => range !== undefined && Number.isSafeInteger(tokens)
    && tokens >= range.min && tokens <= range.max && tokens <= MAX_THINKING_BUDGET_TOKENS
  const presets: number[] = []
  for (const tokens of new Set(model.reasoningBudgetPresets ?? [])) {
    if (valid(tokens)) presets.push(tokens)
    else onWarning?.(ignoredBudgetReason(model, tokens, range))
  }
  presets.sort((a, b) => a - b)
  if (range && model.reasoningControl === 'budget') {
    const choices: { id: string; tokens: number }[] = Object.entries(BUDGET_PRESETS).filter(([, tokens]) => valid(tokens))
      .map(([id, tokens]) => ({ id, tokens }))
    const existing = new Set(choices.map(choice => choice.tokens))
    for (const tokens of new Set(presets.length > 0 || choices.length > 0 ? presets : [range.min])) {
      if (valid(tokens) && !existing.has(tokens)) { choices.push({ id: `budget:${tokens}`, tokens }); existing.add(tokens) }
    }
    const enabled = choices.sort((a, b) => a.tokens - b.tokens)
      .map(({ id, tokens }) => ({ id, name: `${tokens.toLocaleString('en-US')} tokens` }))
    return model.thinkingLevelMap?.off === null ? enabled : [{ id: 'off', name: 'Off' }, ...enabled]
  }
  return [...getSupportedThinkingLevels(model).map(id => ({
    id,
    name: model.reasoningControl === 'toggle' && id === 'high' ? 'On'
      : `${id.charAt(0).toUpperCase()}${id.slice(1)}`,
  })), ...range === undefined ? [] : presets
    .map(tokens => ({ id: `budget:${tokens}`, name: `${tokens.toLocaleString('en-US')} tokens` }))]
}

export type ReasoningIntent =
  | { kind: 'default' }
  | { kind: 'off' }
  | { kind: 'on' }
  | { kind: 'effort'; level: Exclude<ModelThinkingLevel, 'off'> }
  | { kind: 'budget'; tokens: number; min: number }

function clampThinkingBudget(range: ThinkingBudgetRange, requested: number | undefined): number {
  if (requested === undefined || !Number.isFinite(requested)) return range.min
  return Math.min(Math.max(Math.round(requested), range.min), range.max)
}

export function reasoningIntent(model: Model<Api>, level: string | undefined, onWarning?: (reason: string) => void): ReasoningIntent {
  if (level === undefined) return { kind: 'default' }
  if (level === 'off') return { kind: 'off' }
  const range = reasoningBudgetRange(model)
  if (range && (model.reasoningControl === 'budget' || level.startsWith('budget:'))) {
    const requested = level.startsWith('budget:') ? Number(level.slice(7))
      : BUDGET_PRESETS[level as keyof typeof BUDGET_PRESETS] as number | undefined
    const usable = requested !== undefined && Number.isSafeInteger(requested)
      && requested >= range.min && requested <= range.max
    const tokens = usable ? requested : clampThinkingBudget(range, requested)
    if (!usable) {
      onWarning?.(`selected thinking budget ${requested === undefined ? 'unavailable' : String(requested)} was clamped to ${tokens} tokens for model "${model.id}"`)
    }
    return { kind: 'budget', min: range.min, tokens }
  }
  return model.reasoningControl === 'toggle' ? { kind: 'on' }
    : { kind: 'effort', level: level as Exclude<ModelThinkingLevel, 'off'> }
}

function object(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown> : undefined
}

function withoutKeys(value: unknown, keys: readonly string[]): unknown {
  const source = object(value)
  if (!source) return value
  const result = { ...source }
  for (const key of keys) delete result[key]
  return Object.keys(result).length > 0 ? result : undefined
}

export function reasoningRequest(intent: ReasoningIntent): {
  reasoning?: Exclude<ModelThinkingLevel, 'off'>
  thinkingBudgets?: ThinkingBudgets
  onPayload: (payload: unknown) => unknown
} {
  return {
    ...intent.kind === 'effort' ? { reasoning: intent.level }
      : intent.kind === 'budget' ? { reasoning: 'high' as const, thinkingBudgets: { high: intent.tokens } }
        : intent.kind === 'on' ? { reasoning: 'high' as const } : {},
    onPayload(payload) {
      if (intent.kind === 'off' || intent.kind === 'effort') return payload
      const source = object(payload)
      if (!source) return payload
      const body = { ...source }
      if (intent.kind === 'budget') {
        const thinking = object(body.thinking)
        const actual = thinking?.budget_tokens ?? body.thinking_token_budget ?? body.thinking_budget ?? body.thinking_budget_tokens
        const ceiling = body.max_tokens ?? body.max_completion_tokens
        if (typeof actual !== 'number' || actual < intent.min
          || typeof ceiling === 'number' && actual > ceiling - 1024) {
          throw new LlmError(`commandcode thinking budget requires at least ${intent.min} tokens of available thinking space`, 'INVALID_REQUEST')
        }
      }
      delete body.reasoning_effort
      body.reasoning = withoutKeys(body.reasoning, ['effort'])
      body.output_config = withoutKeys(body.output_config, ['effort'])
      if (intent.kind === 'default') {
        delete body.thinking
        delete body.enable_thinking
        body.chat_template_kwargs = withoutKeys(body.chat_template_kwargs, ['enable_thinking'])
      }
      for (const key of ['reasoning', 'output_config', 'chat_template_kwargs']) {
        if (body[key] === undefined) delete body[key]
      }
      return body
    },
  }
}

export type ModelDetails = Pick<
  CcModel,
  'deprecated' | 'releaseDate' | 'inputModalities' | 'planMonthlyUsage' | 'pricingMultipliers'
  | 'moatPrice' | 'minPlan' | 'freeDailyLimit' | 'supportedEndpoints'
> & { readonly costKnown?: false }

export interface ModelDirectory {
  readonly models: ReadonlyMap<string, Model<Api>>
  readonly details: ReadonlyMap<string, ModelDetails>
  readonly errors: ReadonlyMap<string, string>
  readonly warning?: string
}

function record(value: unknown): Record<string, unknown> { return object(value) ?? {} }

function positiveInteger(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 ? value : undefined
}

/**
 * Derive the SDK base URL for Command Code Provider API:
 * - Anthropic SDK appends `/v1/messages`, so strip trailing `/v1`.
 * - OpenAI Chat Completions & Responses SDKs append `/chat/completions` & `/responses` directly to `/provider/v1`.
 */
export function modelBaseURL(api: Api, baseURL: string, source: ModelSource = 'main'): string {
  const base = assertBaseURL(baseURL, source === 'free' ? 'freeBaseURL' : 'baseURL')
  return api === 'anthropic-messages' ? base.replace(/\/v1$/, '') : base
}

/**
 * Choose the optimal Command Code endpoint for a model:
 * - Claude models (or models only supporting `/messages`) use Anthropic Messages.
 * - OpenAI `gpt-*` models supporting `/responses` use OpenAI Responses.
 * - Open & other models prefer OpenAI Chat Completions when supported (avoiding
 *   Messages-lane 503 overload spikes), falling back to `/responses` or `/messages`.
 */
function selectApi(id: string, endpoints: readonly string[]): Api | undefined {
  const lower = id.toLowerCase()
  const hasMessages = endpoints.includes('/messages')
  const hasResponses = endpoints.includes('/responses')
  const hasChat = endpoints.includes('/chat/completions')
  if (lower.startsWith('claude-') && hasMessages) return 'anthropic-messages'
  if (hasMessages && !hasChat && !hasResponses) return 'anthropic-messages'
  if (lower.startsWith('gpt-') && hasResponses) return 'openai-responses'
  if (hasChat) return 'openai-completions'
  if (hasResponses) return 'openai-responses'
  if (hasMessages) return 'anthropic-messages'
  return undefined
}

function compatibility(api: Api, id: string, efforts: readonly ModelThinkingLevel[]): Model<Api>['compat'] {
  const family = id.toLowerCase()
  if (api === 'openai-completions') {
    const format = /deepseek|moonshot|kimi|longcat|meituan/.test(family) ? 'deepseek'
      : /z-ai|zai-org|zhipu|\bglm/.test(family) ? 'zai'
        : /qwen|alibaba/.test(family) ? 'qwen' : 'openai'
    return {
      supportsStore: false,
      supportsDeveloperRole: false,
      maxTokensField: 'max_tokens',
      supportsReasoningEffort: efforts.length > 0,
      thinkingFormat: format,
    }
  }
  if (api === 'openai-responses') {
    return { sessionAffinityFormat: 'openai-nosession' }
  }
  if (api === 'anthropic-messages') {
    const adaptive = ADAPTIVE_THINKING.test(family)
    return {
      forceAdaptiveThinking: adaptive,
      supportsTemperature: true,
      ...(family.includes('qwen') ? { allowEmptySignature: true } : {}),
    }
  }
  return undefined
}

function buildReasoningControls(
  api: Api,
  reasoningSupported: boolean,
  efforts: readonly ModelThinkingLevel[],
  compat: Model<Api>['compat'],
): Pick<Model<Api>, 'reasoning' | 'thinkingLevelMap' | 'reasoningControl' | 'reasoningBudget'> {
  const map = unsupportedThinkingLevels()
  if (!reasoningSupported) return { reasoning: false, thinkingLevelMap: map }
  for (const level of efforts) {
    if (THINKING_LEVELS.includes(level)) map[level] = level === 'off' ? 'none' : level
  }
  const format = (compat as { thinkingFormat?: string } | undefined)?.thinkingFormat
  const native = api === 'anthropic-messages' || NATIVE_THINKING_FLAGS.has(format ?? '')
  if (efforts.length === 0) {
    if (api === 'anthropic-messages' && supportsThinkingBudget(api, compat)) {
      map.high = 'high'
      return {
        reasoning: true,
        thinkingLevelMap: map,
        reasoningControl: 'budget',
        reasoningBudget: { min: 1024, max: 64_000 },
      }
    }
    if (native) {
      map.high = 'high'
      delete map.off
      return { reasoning: true, thinkingLevelMap: map, reasoningControl: 'toggle' }
    }
    return { reasoning: false, thinkingLevelMap: map }
  }
  return {
    reasoning: true,
    thinkingLevelMap: map,
    reasoningControl: 'effort',
    ...(api === 'anthropic-messages' && supportsThinkingBudget(api, compat)
      ? { reasoningBudget: { min: 1024, max: 64_000 } }
      : {}),
  }
}

function listingRows(body: unknown, onInvalidRows?: (warning: string) => void): Record<string, unknown>[] {
  const data = record(body).data
  if (!Array.isArray(data)) throw new Error('the model listing has no "data" array')
  const rows: Record<string, unknown>[] = [], invalid: number[] = []
  for (const [index, entry] of data.entries()) {
    const row = record(entry)
    if (typeof row.id === 'string' && row.id.trim().length > 0) rows.push(row)
    else invalid.push(index + 1)
  }
  if (data.length > 0 && rows.length === 0) throw new Error('the nonempty model listing has no valid model ids')
  if (invalid.length > 0) {
    onInvalidRows?.(`Model listing ignored ${invalid.length} of ${data.length} rows with invalid model ids (rows ${invalid.slice(0, 8).join(', ')}${invalid.length > 8 ? ', …' : ''}); the listing may be incomplete`)
  }
  return rows
}

/** Extract chat-capable endpoints from Command Code's `supported_endpoints` or structured `api` declaration. */
function endpointsOf(data: Record<string, unknown>): string[] {
  if (Array.isArray(data.supported_endpoints)) {
    return data.supported_endpoints.filter((item): item is string => typeof item === 'string')
  }
  const apiDecl = object(data.api)
  if (!apiDecl) return []
  const out: string[] = []
  if (object(apiDecl['chat-completions'])) out.push('/chat/completions')
  if (object(apiDecl.responses)) out.push('/responses')
  if (object(apiDecl.messages)) out.push('/messages')
  return out
}

export function readLiveModelIds(body: unknown, onInvalidRows?: (warning: string) => void): readonly string[] {
  return [...new Set(listingRows(body, onInvalidRows).filter(row => {
    const eps = endpointsOf(row)
    return eps.length === 0 ? row.type === 'chat' : selectApi(row.id as string, eps) !== undefined
  }).map(row => row.id as string))]
}

export function readModelDirectory(body: unknown, baseURL: string, source: ModelSource = 'main'): ModelDirectory {
  const models = new Map<string, Model<Api>>(), details = new Map<string, ModelDetails>(), errors = new Map<string, string>()
  let warning: string | undefined
  for (const data of listingRows(body, value => { warning = value })) {
    const id = (data.id as string).trim()
    if (details.has(id)) continue
    const endpoints = endpointsOf(data)
    // Decision-only models (e.g. typesafe/jev on /systemone) are not chat models; skip cleanly.
    if (endpoints.length > 0 && endpoints.every(ep => ep === '/systemone')) continue
    if (data.type !== undefined && data.type !== 'chat') continue

    const known = lookupCommandCodeMetadata(id)
    const livePricing = readModelCost(data.pricing ?? data.cost)
    const isFree = livePricing?.free === true
      || (livePricing === undefined && (isFreeModelId(id) || (known?.price !== undefined
        && known.price.input === 0 && known.price.output === 0 && known.price.cacheRead === 0 && known.price.cacheWrite === 0)))

    if (source === 'free' && !isFree) continue

    const price = livePricing?.cost ?? known?.price
    const multipliers = livePricing?.multipliers ?? known?.pricingMultipliers
    const liveModalities = normalizeInputModalities(record(data.modalities).input)
    const defaultFamilyVision = /^(?:claude-|gpt-|google\/)/.test(id.toLowerCase())
    const inputModalities: readonly InputModality[] = liveModalities
      ?? known?.inputModalities
      ?? (defaultFamilyVision ? ['text', 'image'] : ['text'])
    const planMonthlyUsage = parseCcPlanMonthlyUsage(data.plan_monthly_usage) ?? known?.planMonthlyUsage
    const releaseDate = validReleaseDate(data.release_date) ? data.release_date : known?.releaseDate
    const freeDailyLimit = positiveInteger(data.free_daily_limit) ?? known?.freeDailyLimit ?? (isFree ? FREE_DAILY_REQUEST_LIMIT : undefined)

    details.set(id, {
      deprecated: data.status === 'deprecated' || data.deprecated === true,
      ...(releaseDate ? { releaseDate } : {}),
      inputModalities,
      ...(price === undefined ? { costKnown: false } : {}),
      ...(known?.moatPrice ? { moatPrice: known.moatPrice } : {}),
      ...(planMonthlyUsage ? { planMonthlyUsage } : {}),
      ...(known?.minPlan ? { minPlan: known.minPlan } : {}),
      ...(freeDailyLimit === undefined ? {} : { freeDailyLimit }),
      ...(multipliers?.length ? { pricingMultipliers: multipliers } : {}),
      ...(endpoints.length > 0 ? { supportedEndpoints: endpoints } : {}),
    })

    try {
      const api = endpoints.length > 0 ? selectApi(id, endpoints) : 'openai-completions'
      if (!api) throw new Error('missing or unsupported model endpoint')
      if (!inputModalities.includes('text')) throw new Error('missing text input modality')

      const contextWindow = positiveInteger(data.context_length)
        ?? positiveInteger(record(data.limit).context)
        ?? known?.contextWindow
        ?? FALLBACK_CONTEXT_WINDOW
      const maxTokens = positiveInteger(data.max_output_tokens)
        ?? positiveInteger(record(data.limit).output)
        ?? known?.maxTokens
        ?? FALLBACK_MAX_TOKENS
      const liveReasoning = typeof data.reasoning === 'boolean' ? data.reasoning : undefined
      const reasoningSupported = liveReasoning ?? known?.reasoning ?? /^(?:claude-|gpt-|google\/)/.test(id.toLowerCase())
      const efforts: readonly ModelThinkingLevel[] = known?.efforts ?? []
      const compat = compatibility(api, id, efforts)
      const controls = buildReasoningControls(api, reasoningSupported, efforts, compat)

      models.set(id, {
        id,
        source,
        name: typeof data.name === 'string' && data.name.length > 0 ? data.name : id,
        provider: source === 'main' ? SDK_PROVIDER_ID : 'commandcode-free',
        api,
        baseUrl: modelBaseURL(api, baseURL, source),
        compat,
        ...controls,
        input: inputModalities.filter((modality): modality is 'text' | 'image' => modality === 'text' || modality === 'image'),
        contextWindow,
        maxTokens,
        cost: price
          ? {
            input: price.input,
            output: price.output,
            cacheRead: price.cacheRead,
            cacheWrite: price.cacheWrite,
            ...(price.tiers ? { tiers: price.tiers.map(tier => ({ ...tier })) } : {}),
          }
          : { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
        ...(multipliers === undefined ? {} : { multipliers }),
      })
    } catch (error) {
      errors.set(id, error instanceof Error ? error.message : String(error))
    }
  }
  return { models, details, errors, ...(warning === undefined ? {} : { warning }) }
}

export const MODEL_LISTING_MAX_BYTES = 16 * 1024 * 1024
const CACHE_MAX_BYTES = MODEL_LISTING_MAX_BYTES + 4096
const FETCH_TIMEOUT_MS = 30_000
const STALE_WHILE_REVALIDATE_MS = 5 * 60_000

export interface CachedDirectory { readonly body: unknown; readonly etag?: string; readonly savedAtMs: number }

export function catalogCachePath(source: ModelSource = 'main'): string {
  return resolve(process.env.DSH_HOME?.trim() || join(homedir(), '.dsh'), 'cache', 'dsh-commandcode', `${source}.models.json`)
}

export function catalogETag(value: unknown): string | undefined {
  return typeof value === 'string' && value.length <= 1024 && /^(W\/)?"[\x21\x23-\x7e\x80-\xff]*"$/.test(value) ? value : undefined
}

export async function readCatalogCache(path: string, sourceURL: string): Promise<CachedDirectory | undefined> {
  try {
    const info = await stat(path)
    if (!info.isFile() || info.size > CACHE_MAX_BYTES) return undefined
    const chunks: Buffer[] = []; let size = 0
    for await (const chunk of createReadStream(path)) {
      size += (chunk as Buffer).length
      if (size > CACHE_MAX_BYTES) return undefined
      chunks.push(chunk as Buffer)
    }
    const value = record(JSON.parse(Buffer.concat(chunks, size).toString('utf8')))
    if (value.version !== 1 || value.sourceURL !== sourceURL
      || typeof value.savedAtMs !== 'number' || !Number.isSafeInteger(value.savedAtMs) || value.savedAtMs < 0 || value.savedAtMs > Date.now()
      || value.etag !== undefined && catalogETag(value.etag) === undefined) return undefined
    return { body: value.body, savedAtMs: value.savedAtMs, etag: catalogETag(value.etag) }
  } catch { return undefined }
}

export async function writeCatalogCache(path: string, sourceURL: string, value: CachedDirectory): Promise<boolean> {
  const temporary = `${path}.tmp-${process.pid}-${randomUUID()}`
  try {
    const content = JSON.stringify({ version: 1, sourceURL, ...value })
    if (Buffer.byteLength(content) > CACHE_MAX_BYTES) return false
    await mkdir(dirname(path), { recursive: true })
    await writeFile(temporary, content, { flag: 'wx', mode: 0o600 })
    await rename(temporary, path)
    return true
  } catch { return false }
  finally { await rm(temporary, { force: true }).catch(() => {}) }
}

export { PROVIDER_ID, DISPLAY_NAME, FREE_PROVIDER_ID, FREE_DISPLAY_NAME, DEFAULT_BASE_URL, DEFAULT_FREE_BASE_URL } from './contracts.ts'

export interface CatalogSnapshot {
  readonly source: ModelSource
  readonly details: ModelDirectory['details']
  readonly models: ReadonlyMap<string, Model<Api>>
  readonly unavailable: ReadonlyMap<string, string>
  readonly provider: Provider
  readonly live: boolean
  readonly failure?: unknown
  readonly warning?: string
  readonly updatedAtMs?: number
  readonly fetchedAtMs: number
}

function waitForSnapshot(pending: Promise<CatalogSnapshot>, signal?: AbortSignal): Promise<CatalogSnapshot> {
  if (!signal) return pending
  return new Promise((resolvePromise, reject) => {
    const abort = (): void => {
      signal.removeEventListener('abort', abort)
      reject(new LlmError('commandcode catalog request aborted by caller', 'ABORTED', { cause: signal.reason }))
    }
    pending.then(
      value => { signal.removeEventListener('abort', abort); resolvePromise(value) },
      error => { signal.removeEventListener('abort', abort); reject(error) },
    )
    if (signal.aborted) abort()
    else signal.addEventListener('abort', abort, { once: true })
  })
}

function buildProvider(baseURL: string, models: readonly Model<Api>[], source: ModelSource): Provider {
  return createProvider({
    id: source === 'main' ? SDK_PROVIDER_ID : 'commandcode-free',
    name: source === 'main' ? DISPLAY_NAME : FREE_DISPLAY_NAME,
    baseUrl: baseURL,
    auth: { apiKey: { name: 'Command Code API key', resolve: () => Promise.resolve({ auth: {}, source: 'Command Code API key' }) } },
    models: [...models],
    api: {
      'anthropic-messages': anthropicMessagesApi,
      'openai-completions': openAICompletionsApi,
      'openai-responses': openAIResponsesApi,
    },
  })
}

/** One gateway owns its membership, disk cache, validator, refresh and failure backoff. */
export class CommandCodeCatalog {
  private served: CatalogSnapshot | undefined
  private pending: Promise<CatalogSnapshot> | undefined
  private initialized: Promise<void> | undefined
  private cached: CachedDirectory | undefined
  private startupCache: CatalogSnapshot | undefined
  private refreshAtMs = 0
  private failures = 0
  private readonly url: string
  private readonly cachePath: string

  constructor(
    private readonly baseURL: string,
    private readonly refreshMs: number,
    private readonly onFallback: (detail: { url: string; error: unknown; kept: number }) => void = () => {},
    private readonly onOmitted: (ids: readonly string[]) => void = () => {},
    private readonly onRefresh: () => void = () => {},
    private readonly fetcher?: typeof globalThis.fetch,
    private readonly onWarning?: (warning: string) => void,
    readonly source: ModelSource = 'main',
  ) {
    this.baseURL = assertBaseURL(baseURL, source === 'main' ? 'baseURL' : 'freeBaseURL')
    this.url = `${this.baseURL}/models`
    this.cachePath = catalogCachePath(source)
  }

  async snapshot(force = false, signal?: AbortSignal): Promise<CatalogSnapshot> {
    if (signal?.aborted) throw new LlmError('commandcode catalog request aborted by caller', 'ABORTED', { cause: signal.reason })
    await waitForSnapshot((this.initialized ??= this.restore()).then(() => this.served ?? this.empty()), signal)
    if (!force && this.served && Date.now() < this.refreshAtMs) return this.served
    const background = !force && this.startupCache !== undefined && this.served === this.startupCache
    const pending = this.pending ??= this.refresh(!force && this.served !== undefined).finally(() => { this.pending = undefined; this.startupCache = undefined })
    void pending.catch(() => {})
    return background ? this.served! : waitForSnapshot(pending, signal)
  }

  private empty(): CatalogSnapshot {
    return { source: this.source, details: new Map(), models: new Map(), unavailable: new Map(),
      provider: buildProvider(this.baseURL, [], this.source), live: false, fetchedAtMs: Date.now() }
  }

  private build(directory: ModelDirectory, live: boolean, updatedAtMs: number): CatalogSnapshot {
    return { source: this.source, details: directory.details, models: directory.models, unavailable: directory.errors,
      provider: buildProvider(this.baseURL, [...directory.models.values()], this.source), live,
      updatedAtMs, fetchedAtMs: Date.now(), ...directory.warning === undefined ? {} : { warning: directory.warning } }
  }

  private async restore(): Promise<void> {
    const cached = await readCatalogCache(this.cachePath, this.url)
    if (!cached) return
    try {
      this.served = this.build(readModelDirectory(cached.body, this.baseURL, this.source), false, cached.savedAtMs)
      this.startupCache = this.served
      this.cached = cached
    } catch { /* Corrupt cache ignored. */ }
  }

  private async refresh(notify: boolean): Promise<CatalogSnapshot> {
    let snapshot: CatalogSnapshot
    try {
      const { response, body } = await fetchJsonResponse(this.url, {
        method: 'GET', cache: 'no-cache', headers: { ...attributionHeaders(), accept: 'application/json',
          ...this.cached?.etag === undefined ? {} : { 'if-none-match': this.cached.etag } },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        redirect: 'error',
      }, MODEL_LISTING_MAX_BYTES, 'gzip', this.fetcher)
      const notModified = response.status === 304 && this.cached !== undefined
      if (!notModified && !response.ok) throw new LlmError(`HTTP ${response.status}`, 'DISCOVERY_FAILED')
      const document = notModified ? this.cached!.body : body
      let directory: ModelDirectory
      try { directory = readModelDirectory(document, this.baseURL, this.source) }
      catch (error) { throw new LlmError(`invalid model listing: ${error instanceof Error ? error.message : 'invalid data'}`, 'DISCOVERY_FAILED', { cause: error }) }
      this.cached = { body: document, savedAtMs: Date.now(),
        etag: catalogETag(response.headers.get('etag')) ?? (notModified ? this.cached?.etag : undefined) }
      snapshot = this.build(directory, true, this.cached.savedAtMs)
      await writeCatalogCache(this.cachePath, this.url, this.cached)
      this.failures = 0
    } catch (error) {
      const detail = error instanceof LlmError ? error.message : error instanceof SyntaxError ? 'invalid JSON response'
        : error instanceof RangeError ? `response exceeds the ${MODEL_LISTING_MAX_BYTES} byte limit` : transportFailure(error)
      const failure = new LlmError(`could not refresh ${diagnosticURL(this.url)}: ${detail}`, 'DISCOVERY_FAILED', { cause: error })
      snapshot = { ...(this.served ?? this.empty()), live: false, failure, fetchedAtMs: Date.now() }
      this.failures = Math.min(this.failures + 1, 5)
      try { this.onFallback({ url: diagnosticURL(this.url), error: failure, kept: snapshot.models.size }) } catch { /* ignore */ }
    }
    this.served = snapshot
    this.refreshAtMs = snapshot.fetchedAtMs + (this.failures === 0 ? this.refreshMs : Math.min(this.refreshMs, 5000 * 2 ** (this.failures - 1), 60_000))
    try {
      if (snapshot.warning && snapshot.live) this.onWarning?.(snapshot.warning)
      if (snapshot.unavailable.size) this.onOmitted([...snapshot.unavailable.keys()])
      if (notify) this.onRefresh()
    } catch { /* ignore */ }
    return snapshot
  }

  async forModel(id: string, signal?: AbortSignal): Promise<CatalogSnapshot> {
    if (signal?.aborted) throw new LlmError('commandcode catalog request aborted by caller', 'ABORTED', { cause: signal.reason })
    const cached = this.served
    if (cached?.models.has(id) && cached.updatedAtMs !== undefined && Date.now() < cached.updatedAtMs + this.refreshMs + STALE_WHILE_REVALIDATE_MS) {
      void this.snapshot().catch(() => {})
      return cached
    }
    let snapshot = await this.snapshot(false, signal)
    if ((!snapshot.models.has(id) && (snapshot === cached || this.pending !== undefined))
      || this.pending !== undefined && snapshot.updatedAtMs !== undefined && Date.now() >= snapshot.updatedAtMs + this.refreshMs + STALE_WHILE_REVALIDATE_MS) {
      snapshot = await this.snapshot(true, signal)
    }
    if (snapshot.unavailable.has(id)) throw new LlmError(`commandcode model "${id}" is advertised but cannot be configured: ${snapshot.unavailable.get(id)}; refresh the model list to retry`, 'MODEL_METADATA_UNAVAILABLE')
    if (!snapshot.models.has(id) && !snapshot.live) throw listingError(snapshot)
    return snapshot
  }
}

function listingError(snapshot: CatalogSnapshot): LlmError {
  return new LlmError(`llm-commandcode: ${snapshot.failure instanceof Error ? snapshot.failure.message : 'the live model listing is unreachable'}; refresh the model list to retry`, 'DISCOVERY_FAILED', { cause: snapshot.failure })
}

export function catalogCcModel(snapshot: CatalogSnapshot, model: Model<Api>): CcModel {
  const details = snapshot.details.get(model.id)
  const price = publishedPrice(model, details)
  return {
    id: model.id,
    name: model.name,
    ...(price === undefined ? {} : { price }),
    source: snapshot.source,
    ...details,
  }
}

function describeCatalog(snapshot: CatalogSnapshot): CcModel[] {
  return sortModels([
    ...[...snapshot.models.values()].map(model => {
      const budget = reasoningBudgetRange(model)
      return {
        ...catalogCcModel(snapshot, model),
        contextWindow: model.contextWindow,
        maxTokens: model.maxTokens,
        ...(budget === undefined ? {} : { reasoningBudget: budget }),
      }
    }),
    ...[...snapshot.unavailable.keys()].map(id => ({ id, name: id, configurationMissing: true })),
  ].map(model => ({ ...model, source: snapshot.source, ...snapshot.details.get(model.id) })))
}

function publishedPrice(model: Model<Api>, details: ModelDetails | undefined): CcModelPrice | undefined {
  if (details?.costKnown === false) return undefined
  const { input, output, cacheRead, cacheWrite, tiers } = model.cost
  return {
    input, output, cacheRead, cacheWrite,
    ...(tiers === undefined || tiers.length === 0 ? {} : {
      tiers: tiers.map(tier => ({
        inputTokensAbove: tier.inputTokensAbove,
        input: tier.input, output: tier.output, cacheRead: tier.cacheRead, cacheWrite: tier.cacheWrite,
      })),
    }),
    ...(model.multipliers === undefined ? {} : { multipliers: true }),
  }
}

export async function discoverCatalogModels(catalog: CommandCodeCatalog, signal?: AbortSignal): Promise<readonly LlmDiscoveredModel[]> {
  const snapshot = await catalog.snapshot(true, signal)
  if (!snapshot.live) throw listingError(snapshot)
  return describeCatalog(snapshot).map(({ id, name, contextWindow, maxTokens }) => ({
    id,
    name: snapshot.unavailable.has(id) ? `${id} (configuration unavailable: ${snapshot.unavailable.get(id)})` : name,
    contextWindow,
    maxTokens,
  }))
}

export async function discoverSettingsModels(catalog: CommandCodeCatalog, freeCatalog?: CommandCodeCatalog): Promise<CcModelCatalog> {
  const snapshots = await Promise.all([catalog.snapshot(true), ...freeCatalog ? [freeCatalog.snapshot(true)] : []])
  const sources: Record<ModelSource, CcCatalogSourceStatus> = { main: {}, free: {} }
  for (const snapshot of snapshots) sources[snapshot.source] = {
    ...(snapshot.updatedAtMs === undefined ? {} : { updatedAt: snapshot.updatedAtMs }),
    ...(snapshot.live ? {} : { error: listingError(snapshot).message }),
    ...(snapshot.warning === undefined ? {} : { warning: snapshot.warning }),
  }
  const errors = snapshots.filter(snapshot => !snapshot.live).map(snapshot => listingError(snapshot).message)
  return {
    models: snapshots.flatMap(describeCatalog),
    stale: errors.length > 0,
    sources,
    ...(errors.length > 0 ? { error: errors.join('; ') } : {}),
  }
}

export class CcCatalogManager {
  private readonly current = new Map<ModelSource, { key: string; catalog: CommandCodeCatalog }>()
  constructor(private readonly options: {
    transport: ProxyTransport
    onFallback?: (detail: { url: string; error: unknown; kept: number }) => void
    onOmitted?: (ids: readonly string[]) => void
    onRefresh?: () => void
    onWarning?: (warning: string) => void
  }) {}

  forConfig(config: CommandCodeConfig, source: ModelSource = 'main'): CommandCodeCatalog {
    const baseURL = assertBaseURL(source === 'main' ? config.baseURL : config.freeBaseURL, source === 'main' ? 'baseURL' : 'freeBaseURL')
    const key = JSON.stringify([baseURL, config.refreshMinutes, assertProxyURL(config.proxyURL)])
    if (this.current.get(source)?.key !== key) {
      const catalog = new CommandCodeCatalog(
        baseURL,
        config.refreshMinutes * 60_000,
        this.options.onFallback,
        this.options.onOmitted,
        () => { if (this.current.get(source)?.catalog === catalog) this.options.onRefresh?.() },
        this.options.transport.forProxy(config.proxyURL),
        this.options.onWarning,
        source,
      )
      this.current.set(source, { key, catalog })
    }
    return this.current.get(source)!.catalog
  }
}

const PROBE_TIMEOUT_MS = 10_000

/** Safely test reachability of one gateway's keyless `/models` listing. */
export async function probeGatewayEndpoint(
  rawBaseURL: string,
  source: ModelSource,
  fetcher?: typeof globalThis.fetch,
): Promise<ProbeEndpointResult> {
  const started = Date.now()
  let baseURL: string
  try {
    baseURL = assertBaseURL(rawBaseURL, source === 'main' ? 'baseURL' : 'freeBaseURL')
  } catch (error) {
    return { ok: false, latencyMs: 0, error: error instanceof Error ? error.message : String(error) }
  }
  const url = `${baseURL}/models`
  const safeUrl = diagnosticURL(url)
  try {
    const { response, body } = await fetchJsonResponse(url, {
      method: 'GET',
      cache: 'no-cache',
      headers: { ...attributionHeaders(), accept: 'application/json' },
      signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
      redirect: 'error',
    }, MODEL_LISTING_MAX_BYTES, 'gzip', fetcher)
    const latencyMs = Math.max(0, Date.now() - started)
    if (!response.ok) {
      return { ok: false, url: safeUrl, status: response.status, latencyMs, error: `HTTP ${response.status}` }
    }
    try {
      const directory = readModelDirectory(body, baseURL, source)
      return { ok: true, url: safeUrl, status: response.status, latencyMs, modelCount: directory.models.size }
    } catch (error) {
      return {
        ok: false,
        url: safeUrl,
        status: response.status,
        latencyMs,
        error: `invalid model listing: ${error instanceof Error ? error.message : 'invalid data'}`,
      }
    }
  } catch (error) {
    const latencyMs = Math.max(0, Date.now() - started)
    const detail = error instanceof LlmError ? error.message
      : error instanceof SyntaxError ? 'invalid JSON response'
        : error instanceof RangeError ? `response exceeds the ${MODEL_LISTING_MAX_BYTES} byte limit`
          : transportFailure(error)
    return { ok: false, url: safeUrl, latencyMs, error: detail }
  }
}

export class CcModelsService extends TypertRemoteService {
  constructor(ctx: Context, private readonly options: {
    catalog: () => CommandCodeCatalog
    freeCatalog?: () => CommandCodeCatalog | undefined
    config?: () => CommandCodeConfig
    transport?: ProxyTransport
    onRefresh?: () => void
  }) { super(ctx, 'commandCodeModels') }

  async read(): Promise<CcModelCatalog> {
    try { return await discoverSettingsModels(this.options.catalog(), this.options.freeCatalog?.()) }
    finally { this.options.onRefresh?.() }
  }

  async probe(input: ConnectionProbeInput = {}): Promise<ConnectionProbeResult> {
    const live = this.options.config?.()
    const rawProxy = input.proxyURL !== undefined ? input.proxyURL.trim() : (live?.proxyURL ?? '')
    let fetcher: typeof globalThis.fetch | undefined
    try {
      const proxy = assertProxyURL(rawProxy)
      fetcher = this.options.transport?.forProxy(proxy)
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      return { main: { ok: false, latencyMs: 0, error: message } }
    }
    const mainBase = input.baseURL?.trim() || live?.baseURL || DEFAULT_BASE_URL
    const freeBase = input.freeBaseURL?.trim() || live?.freeBaseURL || DEFAULT_FREE_BASE_URL
    const includeFree = input.includeFree ?? (live?.freeEnabled === true)
    const [main, free] = await Promise.all([
      probeGatewayEndpoint(mainBase, 'main', fetcher),
      includeFree ? probeGatewayEndpoint(freeBase, 'free', fetcher) : Promise.resolve(undefined),
    ])
    return free === undefined ? { main } : { main, free }
  }
}
