/** Request snapshots, SDK dispatch, deadlines, ledger recording and seamless account fallback. */
import {
  type CcModelLimits,
  isModelEnabled,
  accountsOf,
  accountRefOf,
  accountPlanOf,
  type CcAccountSwitch,
  type ModelSource,
  FREE_PROVIDER_ID,
  FREE_DISPLAY_NAME,
  modelSettingsKey,
  defaultCcRetryPolicy,
  DEFAULT_CC_PLAN,
} from './contracts.ts'
import { evaluatePriceMultiplier, nextCatalogMultiplierTransitionMs, type PriceMultiplier } from './pricing.ts'
import { resolveActiveCcPlan, resolveModelCatalogBadge, type CatalogBadge } from './model-badge.ts'
import { effectiveModelPrice, isFreePrice, resolvePlanMonthlyUsd } from './quota-estimate.ts'
import { normalizeContext } from 'commandcode-pi-ai'
import { estimateContextTokens } from 'commandcode-pi-ai/utils/estimate'
import {
  LlmError,
  attributionHeaders,
  contentHasImage,
  resolveRetryPolicy,
  type ResolvedRetryPolicy,
  type GenerateOptions,
  type ImageAttachmentAccess,
  type StreamChunk,
  LlmAdapter,
  ReasoningEffortId,
  type LlmModelInfo,
  type LlmResolvedModelInfo,
} from '@deepseek-ai/dsh-llm'
import type { AttachmentStore, ImageAttachmentRef } from '@deepseek-ai/dsh-attachment'
import { deadline, idleWatchdog, timeoutOf } from '@deepseek-ai/dsh-timeout'
import type { Api, Model, Provider } from './sdk-types.ts'
import {
  type CommandCodeConfig,
  DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS,
  assertBaseURL,
  DEFAULT_REQUEST_TIMEOUT_MS,
} from './config.ts'
import {
  toPiContext,
  toStreamChunks,
  piContextUsageKey,
  requestImageTargetFor,
  type CompatibleImageRequestTarget,
  type PiImageRequestContext,
} from './conversion.ts'
import { GatewayDiagnostics, waitWithSignal, ProxyTransport } from './transport.ts'
import {
  reasoningChoices,
  reasoningIntent,
  reasoningRequest,
  PROVIDER_ID,
  DISPLAY_NAME,
  CommandCodeCatalog,
  type CatalogSnapshot,
  catalogCcModel,
  CcCatalogManager,
} from './catalog.ts'
import { createHash, randomUUID } from 'node:crypto'
import { accountFallback, gatewayKeyRejectionTtlMs } from './accounts.ts'
import { FreeChannelState } from './free-channel.ts'
import type { UsageLedgerRecord } from './usage-ledger.ts'

const DEFAULT_MAX_TOKENS = 65_536
const BADGE_CLOCK_MAX_DELAY_MS = 2_147_483_647
const MAX_REJECTED_KEY_REFS = 64
const MAX_CREDENTIAL_VERSIONS = 64

function observe(observer: (() => void) | undefined): void {
  if (observer === undefined) return
  try { observer() } catch { /* Diagnostics cannot fail a request. */ }
}

function endpointOrigin(raw: string): string {
  try { return new URL(raw).origin } catch { return '[invalid URL]' }
}

/**
 * Whether the Free route may reuse saved Command Code credentials.
 * Saved keys are bound strictly to `https://api.commandcode.ai` (default port)
 * or a `freeBaseURL` sharing `baseURL`'s exact origin.
 */
export function freeReusesSavedKeys(config: Pick<CommandCodeConfig, 'baseURL' | 'freeBaseURL'>): boolean {
  let free: URL
  try { free = new URL(config.freeBaseURL) } catch { return false }
  if (free.hostname.toLowerCase() === 'api.commandcode.ai') return free.protocol === 'https:' && free.port === ''
  try { return free.origin === new URL(config.baseURL).origin } catch { return false }
}

/** Cap large models at 64k unless the caller or settings specify an allowance. */
export function requestMaxTokens(
  model: { id: string; maxTokens: number; source?: ModelSource },
  limits: CcModelLimits,
  requested?: number,
): number | undefined {
  const configured = limits[modelSettingsKey(model)]?.maxTokens ?? undefined
  const allowance = configured === undefined ? requested : Math.min(requested ?? configured, configured)
  return allowance ?? (model.maxTokens > DEFAULT_MAX_TOKENS ? DEFAULT_MAX_TOKENS : undefined)
}

export interface CommandCodeImageAccess {
  resolveAttachments: () => AttachmentStore | undefined
  resolveImageAccess: (attachments: AttachmentStore, ref: ImageAttachmentRef) => ImageAttachmentAccess | undefined
}

export interface CommandCodeRequestExecutorOptions {
  freeChannel?: FreeChannelState
  resolveApiKey: (config: CommandCodeConfig, signal?: AbortSignal) => Promise<string | undefined>
  imageAccess?: CommandCodeImageAccess
  onReplayDegrade?: (reason: string) => void
  onModelWarning?: (detail: { model: string; reason: string }) => void
}

export interface CommandCodeRequestSnapshot {
  config: CommandCodeConfig
  model: Model<Api>
  provider: Provider
  sessionId: string
  apiKey?: string
}

function resolveReasoningLevel(
  model: Model<Api>,
  effort: GenerateOptions['reasoningEffort'],
  onWarning?: (reason: string) => void,
): string | undefined {
  if (effort === undefined) return undefined
  const supported = reasoningChoices(model, onWarning).map(choice => choice.id)
  if (supported.some(level => level === effort)) return effort
  throw new LlmError(
    `commandcode model "${model.id}" does not support reasoning effort "${effort}"`,
    'UNSUPPORTED_REASONING_EFFORT',
  )
}

/** Shares the adapter's transport without owning its lifetime or retrying accounts. */
export class CommandCodeRequestExecutor {
  constructor(
    private readonly options: CommandCodeRequestExecutorOptions,
    private readonly transport: ProxyTransport,
  ) {}

  async *stream(options: GenerateOptions, snapshot: CommandCodeRequestSnapshot): AsyncIterable<StreamChunk> {
    const state = snapshot.model.source === 'free' ? this.options.freeChannel : undefined
    if (!state) { yield* this.attempt(options, snapshot); return }
    options.signal?.throwIfAborted()
    state.assertReady(snapshot.config)
    const ticket = state.begin(snapshot.config)
    let diagnostics: GatewayDiagnostics | undefined
    let finished = false
    const record = async (outcome: 'success' | 'error' | 'aborted', code?: string): Promise<void> => {
      if (finished) return
      finished = true
      const failureCode = code === 'TIMEOUT' ? code
        : diagnostics ? await diagnostics.failureCode(code ?? 'PI_AI_ERROR') : code ?? 'UNKNOWN'
      state.finish(ticket, {
        outcome,
        code: outcome === 'error' ? failureCode : undefined,
        retryAt: diagnostics?.retryDeadline(),
      })
    }
    try {
      for await (const chunk of this.attempt(options, snapshot, value => { diagnostics = value })) {
        if (chunk.type === 'finish') {
          await record(chunk.reason.kind === 'error' ? 'error' : chunk.reason.kind === 'aborted' ? 'aborted' : 'success',
            chunk.reason.kind === 'error' ? chunk.reason.failure.code : undefined)
        }
        yield chunk
      }
      if (!finished) await record('error', 'PI_AI_ERROR')
    } catch (error) {
      await record(options.signal?.aborted && !(error instanceof LlmError && error.code === 'TIMEOUT') ? 'aborted' : 'error',
        error instanceof LlmError ? error.code : 'UNKNOWN')
      throw error
    } finally {
      if (!finished) await record('aborted')
    }
  }

  private async *attempt(
    options: GenerateOptions,
    snapshot: CommandCodeRequestSnapshot,
    onDiagnostics?: (diagnostics: GatewayDiagnostics) => void,
  ): AsyncIterable<StreamChunk> {
    if (options.stop !== undefined) {
      throw new LlmError('llm-commandcode does not support GenerateOptions.stop', 'UNSUPPORTED_OPTION')
    }
    const { config, provider, model, sessionId } = snapshot
    const maxTokens = requestMaxTokens(model, config.modelLimits, options.maxTokens)
    const reasoning = resolveReasoningLevel(model, options.reasoningEffort, reason => observe(() => this.options.onModelWarning?.({ model: model.id, reason })))

    const consumer = new AbortController()
    const upstream = options.signal === undefined
      ? consumer.signal
      : AbortSignal.any([options.signal, consumer.signal])
    using watchdog = idleWatchdog(upstream, config.streamIdleTimeoutMs, 'LLM_STREAM_IDLE_TIMEOUT')
    using preparation = deadline(watchdog.signal, config.requestPreparationTimeoutMs ?? DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS, 'LLM_PREPARATION_TIMEOUT')

    try {
      const apiKey = snapshot.apiKey ?? await waitWithSignal(
        () => this.options.resolveApiKey(config, preparation.signal), preparation.signal,
      )
      if (!apiKey) throw new LlmError('llm-commandcode: no credential resolved for the route', 'MISSING_CREDENTIAL')

      const containsImage = options.messages.some(message => contentHasImage(message.content))
      if (containsImage && !model.input.includes('image')) {
        throw new LlmError(`commandcode model "${model.id}" does not support image input`, 'UNSUPPORTED_CONTENT')
      }
      let imageRequest: PiImageRequestContext | undefined
      if (containsImage) {
        const access = this.options.imageAccess
        const store = access?.resolveAttachments()
        if (access === undefined || store === undefined) {
          throw new LlmError('llm-commandcode image input requires the durable attachment service', 'UNSUPPORTED_CONTENT')
        }
        imageRequest = {
          attachments: store,
          resolveImageAccess: ref => access.resolveImageAccess(store, ref),
          maxImages: config.maxImages ?? undefined,
          maxRequestImageBytes: config.maxRequestImageBytes,
          requestImagePolicy: {
            maxPixels: config.requestImagePixelBudget,
            maxBytes: config.requestImageMaxBytes,
          },
        }
      }

      const onReplayDegrade = this.options.onReplayDegrade === undefined ? undefined
        : (reason: string): void => { observe(() => this.options.onReplayDegrade?.(reason)) }
      const context = await waitWithSignal(() => imageRequest === undefined
        ? Promise.resolve(toPiContext(options, undefined, onReplayDegrade))
        : toPiContext({ ...options, signal: preparation.signal }, imageRequest, onReplayDegrade), preparation.signal)
      preparation[Symbol.dispose]()
      watchdog.signal.throwIfAborted()

      const transcript = normalizeContext(context)
      const usageContext = piContextUsageKey(context, options.provider, model.id)
      const diagnostics = new GatewayDiagnostics({
        provider: String(options.provider),
        model: model.id,
        apiKey,
        proxyURL: config.proxyURL,
        free: model.source === 'free',
        fetch: this.transport.forProxy(config.proxyURL),
        contextWindow: model.contextWindow,
        maxTokens: maxTokens ?? model.maxTokens,
        get estimatedContextTokens(): number { return estimateContextTokens(transcript).tokens },
      })
      onDiagnostics?.(diagnostics)

      const diagnosticsFetch = diagnostics.fetch
      let httpStatus: number | undefined
      const observedFetch: typeof globalThis.fetch = async (input, init) => {
        const response = await diagnosticsFetch(input, init)
        if (!response.ok) httpStatus = response.status
        return response
      }
      const failureFacts = (): { status?: number; providerRetryAfterMs?: number } => {
        const retryAt = diagnostics.retryDeadline()
        const retryAfterMs = retryAt === undefined ? undefined : retryAt - Date.now()
        return {
          ...(httpStatus === undefined ? {} : { status: httpStatus }),
          ...(retryAfterMs === undefined || !Number.isFinite(retryAfterMs) || retryAfterMs <= 0
            ? {} : { providerRetryAfterMs: retryAfterMs }),
        }
      }

      const headers: Record<string, string> = {
        ...attributionHeaders(),
        ...(config.zdrEnabled ? { 'x-cmd-zdr': '1' } : {}),
      }

      const reasoningOptions = reasoningRequest(reasoningIntent(model, reasoning, reason => observe(() => this.options.onModelWarning?.({ model: model.id, reason }))))
      const events = provider.streamSimple(model, transcript, {
        apiKey,
        fetch: observedFetch,
        ...reasoningOptions,
        ...(options.temperature === undefined ? {} : { temperature: options.temperature }),
        ...(maxTokens === undefined ? {} : { maxTokens }),
        sessionId,
        signal: watchdog.signal,
        headers,
        maxRetries: 0,
      })

      const iterator = toStreamChunks(events, model.contextWindow, options.signal, model.id, options.provider, maxTokens, usageContext)[Symbol.asyncIterator]()
      let exhausted = false
      try {
        while (true) {
          const result = await waitWithSignal(() => watchdog.next(iterator), watchdog.signal)
          if (timeoutOf(watchdog.signal, 'LLM_REQUEST_TIMEOUT')) throw new LlmError('commandcode whole request timeout', 'TIMEOUT')
          if (timeoutOf(watchdog.signal, 'LLM_STREAM_IDLE_TIMEOUT') !== undefined) {
            throw new LlmError('commandcode stream idle timeout', 'TIMEOUT')
          }
          if (result.done) {
            exhausted = true
            return
          }
          const chunk = result.value
          if (chunk.type === 'finish' && chunk.reason.kind === 'error') {
            const failure = chunk.reason.failure
            const message = await waitWithSignal(() => diagnostics.failureMessage(failure.message), watchdog.signal)
            const code = await waitWithSignal(() => diagnostics.failureCode(failure.code), watchdog.signal)
            const finished: StreamChunk = {
              ...chunk,
              reason: options.signal?.aborted
                ? { kind: 'aborted', failure: { code: 'ABORTED', message: 'commandcode request aborted by caller' } }
                : { ...chunk.reason, failure: { ...chunk.reason.failure, message, code, ...failureFacts() } },
            }
            yield finished
          } else {
            yield chunk
          }
        }
      } finally {
        if (!exhausted) {
          consumer.abort('commandcode stream consumer stopped')
          try {
            void iterator.return(undefined).catch(() => {})
          } catch { /* ignore */ }
        }
      }
    } catch (error: unknown) {
      if (timeoutOf(preparation.signal, 'LLM_PREPARATION_TIMEOUT')) {
        throw new LlmError('commandcode credential/image preparation timeout', 'TIMEOUT', { cause: error })
      }
      if (timeoutOf(watchdog.signal, 'LLM_REQUEST_TIMEOUT')) {
        throw new LlmError('commandcode whole request timeout', 'TIMEOUT', { cause: error })
      }
      if (timeoutOf(watchdog.signal, 'LLM_STREAM_IDLE_TIMEOUT') !== undefined) {
        throw new LlmError('commandcode stream idle timeout', 'TIMEOUT', { cause: error })
      }
      if (options.signal?.aborted) {
        throw new LlmError('commandcode request aborted by caller', 'ABORTED', { cause: error })
      }
      throw error
    }
  }
}

function withModelLimit(model: Model<Api>, limits: CcModelLimits): Model<Api> {
  const limit = limits[modelSettingsKey(model)]
  if (limit == null) return model
  return {
    ...model,
    contextWindow: limit.contextWindow ?? model.contextWindow,
    maxTokens: limit.maxTokens ?? model.maxTokens,
    reasoningBudgetPresets: limit.thinkingBudgets ?? undefined,
  }
}

export interface CcAccountSettlement {
  seq: number
  generation: number
  sessionId?: string
  sessionRevision?: number
  config: CommandCodeConfig
  ref: string
  notice?: CcAccountSwitch
}

export interface CommandCodeAdapterOptions extends CommandCodeRequestExecutorOptions {
  source?: ModelSource
  transport?: ProxyTransport
  catalog?: (config: CommandCodeConfig) => CommandCodeCatalog
  config: () => CommandCodeConfig
  onFallback?: (detail: { url: string; error: unknown; kept: number }) => void
  onOmitted?: (ids: readonly string[]) => void
  onCatalogWarning?: (warning: string) => void
  onCatalogRefresh?: () => void
  onBadgeStale?: () => void
  accountGeneration?: () => number
  sessionAccount?: (sessionId: string, config: CommandCodeConfig) => { ref: string; revision: number }
  nextCallSequence?: () => number
  onAccountSettled?: (event: CcAccountSettlement) => void
  onAccountSwitch?: (notice: CcAccountSwitch | undefined, config: CommandCodeConfig, seq: number) => void
  onFreeCredentialWithheld?: (detail: { reason: 'unbound-free-endpoint'; freeBaseURL: string }) => void
  /** Persist exact request token usage and cost into the local Host ledger. */
  onUsageRecorded?: (record: UsageLedgerRecord) => void
}

interface CommandCodeModelSnapshot {
  config: CommandCodeConfig
  catalog: CatalogSnapshot
  model: Model<Api>
}

interface CommandCodeCallSnapshot extends CommandCodeModelSnapshot {
  generation: number
}

interface CommandCodeDispatchSnapshot extends CommandCodeCallSnapshot {
  sessionId: string
  routeSessionId?: string
  sessionAccount?: { ref: string; revision: number }
}

interface AccountCandidate {
  ref: string
  apiKey?: string
  credentialVersion: number
  skippedRef?: string
}

const SESSION_PREFIX = 'dsh-cc-session-v1-'

function ccSessionValue(sessionId: string | undefined): string {
  if (sessionId === undefined || sessionId.length === 0) return randomUUID()
  if (!/[^\x21-\x7e]/.test(sessionId) && !sessionId.startsWith(SESSION_PREFIX)) return sessionId
  return SESSION_PREFIX + createHash('sha256').update(sessionId, 'utf16le').digest('base64url')
}

export class CommandCodeAdapter extends LlmAdapter {
  private readonly source: ModelSource
  private readonly resolveCatalog: (config: CommandCodeConfig) => CommandCodeCatalog
  private readonly transport: ProxyTransport
  private readonly ownsTransport: boolean
  private readonly requestExecutor: CommandCodeRequestExecutor
  private readonly freeChannel: FreeChannelState

  private readonly rejectedKeys = new Map<string, Map<string, { until: number; reason: CcAccountSwitch['reason'] }>>()
  private readonly credentialVersions = new Map<string, number>()
  private credentialEpoch = 0
  private callSeq = 0
  private badgeClock: ReturnType<typeof setTimeout> | undefined
  private badgeSchedules: readonly (readonly PriceMultiplier[] | undefined)[] = []

  private nextCallSequence(): number { return this.options.nextCallSequence?.() ?? ++this.callSeq }

  constructor(private readonly options: CommandCodeAdapterOptions) {
    super()
    this.source = options.source ?? 'main'
    this.freeChannel = options.freeChannel ?? new FreeChannelState()
    this.ownsTransport = options.transport === undefined
    this.transport = options.transport ?? new ProxyTransport()
    this.requestExecutor = new CommandCodeRequestExecutor({ ...options, freeChannel: this.freeChannel }, this.transport)
    const catalogs = options.catalog ? undefined : new CcCatalogManager({
      transport: this.transport, onFallback: options.onFallback, onOmitted: options.onOmitted,
      onRefresh: options.onCatalogRefresh, onWarning: options.onCatalogWarning,
    })
    this.resolveCatalog = options.catalog ?? (config => catalogs!.forConfig(config, this.source))
  }

  async dispose(): Promise<void> {
    if (this.badgeClock !== undefined) clearTimeout(this.badgeClock)
    this.badgeClock = undefined
    if (this.ownsTransport) await this.transport.dispose()
  }

  catalogOf(config: CommandCodeConfig): CommandCodeCatalog {
    return this.resolveCatalog(config)
  }

  override providerInfo(provider: string): { id: string; name: string } {
    return { id: provider, name: this.source === 'main' ? DISPLAY_NAME : FREE_DISPLAY_NAME }
  }

  override providerRetryPolicy(_provider: string): ResolvedRetryPolicy | undefined {
    if (this.source !== 'main') return undefined
    const config = this.options.config()
    return resolveRetryPolicy(config.retryPolicy ?? defaultCcRetryPolicy(), 'llm-commandcode.retryPolicy')
  }

  override imageRequestTarget(_provider: string, _model: string, image: ImageAttachmentRef): CompatibleImageRequestTarget {
    const config = this.options.config()
    const target = requestImageTargetFor(image, {
      maxPixels: config.requestImagePixelBudget,
      maxBytes: config.requestImageMaxBytes,
    })
    return {
      width: target.width,
      height: target.height,
      maxBytes: target.maxBytes,
      maxImageBytes: target.maxImageBytes,
      imageTargetBytes: target.imageTargetBytes,
    }
  }

  override async listModels(_provider: string): Promise<readonly LlmModelInfo[]> {
    const config = this.options.config()
    const snapshot = await this.catalogOf(config).snapshot()
    const listed = [...snapshot.models.values()]
      .filter(model => isModelEnabled({ id: model.id, source: this.source, ...snapshot.details.get(model.id) }, config.modelVisibility))
    const badgeOf = this.badgePublisherOf(config, snapshot)
    this.armBadgeClock(badgeOf === undefined ? [] : listed.map(model => snapshot.details.get(model.id)?.pricingMultipliers))
    return listed.map(model => ({
      provider: this.source === 'main' ? PROVIDER_ID : FREE_PROVIDER_ID,
      id: model.id,
      name: model.name,
      inputModalities: [...model.input],
      ...badgeOf?.(model),
    }))
  }

  private badgePublisherOf(config: CommandCodeConfig, snapshot: CatalogSnapshot):
    ((model: Model<Api>) => { badge: CatalogBadge } | undefined) | undefined {
    if (config.showModelMultiplier === false) return undefined
    const plan = resolveActiveCcPlan(config)
    const nowMs = Date.now()
    return model => {
      const badge = resolveModelCatalogBadge({ model: catalogCcModel(snapshot, model), plan, nowMs })
      return badge === undefined ? undefined : { badge }
    }
  }

  private armBadgeClock(schedules?: readonly (readonly PriceMultiplier[] | undefined)[]): void {
    if (this.badgeClock !== undefined) clearTimeout(this.badgeClock)
    this.badgeClock = undefined
    if (schedules !== undefined) this.badgeSchedules = schedules
    if (this.options.onBadgeStale === undefined) return
    const next = nextCatalogMultiplierTransitionMs(this.badgeSchedules, Date.now())
    if (next === undefined) return
    const clock = this.badgeClock = setTimeout(() => {
      if (this.badgeClock === clock) this.badgeClock = undefined
      this.armBadgeClock()
      try { this.options.onBadgeStale?.() } catch { /* ignore */ }
    }, Math.min(Math.max(1_000, next - Date.now() + 50), BADGE_CLOCK_MAX_DELAY_MS))
    clock.unref()
  }

  override async resolveModel(_provider: string, model: string, signal?: AbortSignal): Promise<LlmResolvedModelInfo> {
    const snapshot = await this.modelSnapshot(model, signal)
    return this.modelInfo(snapshot.model, snapshot.config.modelLimits)
  }

  private async modelSnapshot(model: string, signal?: AbortSignal,
    config = structuredClone(this.options.config()),
  ): Promise<CommandCodeModelSnapshot> {
    using preparation = deadline(signal, config.requestPreparationTimeoutMs ?? DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS, 'LLM_PREPARATION_TIMEOUT')
    let catalog: CatalogSnapshot
    try { catalog = await this.catalogOf(config).forModel(model, preparation.signal) }
    catch (error) {
      if (timeoutOf(preparation.signal, 'LLM_PREPARATION_TIMEOUT')) throw new LlmError('commandcode discovery preparation timeout', 'TIMEOUT', { cause: error })
      throw error
    }
    const resolved = catalog.models.get(model)
    if (resolved === undefined) {
      throw new LlmError(`commandcode has no model "${model}"`, 'UNKNOWN_MODEL')
    }
    return { config, catalog, model: withModelLimit(resolved, config.modelLimits) }
  }

  override async prepareCall(_provider: string, model: string, signal?: AbortSignal): Promise<{
    model: LlmResolvedModelInfo
    stream: (options: GenerateOptions) => AsyncIterable<StreamChunk>
  }> {
    const seq = this.nextCallSequence()
    const generation = this.options.accountGeneration?.() ?? 0
    const snapshot = { generation, ...await this.modelSnapshot(model, signal) }
    return {
      model: this.modelInfo(snapshot.model, snapshot.config.modelLimits),
      stream: options => this.streamWithSnapshot(options, snapshot, seq),
    }
  }

  private modelInfo(model: Model<Api>, limits: CcModelLimits): LlmResolvedModelInfo {
    const defaultMaxTokens = requestMaxTokens(model, limits)
    const reasoning: Pick<LlmResolvedModelInfo, 'reasoning'> = {}
    const choices = reasoningChoices(model, reason => observe(() => this.options.onModelWarning?.({ model: model.id, reason })))
    if (choices.length > 0) {
      reasoning.reasoning = {
        efforts: choices.map(choice => ({ ...choice, id: ReasoningEffortId(choice.id) })),
      }
    }
    return {
      provider: this.source === 'main' ? PROVIDER_ID : FREE_PROVIDER_ID,
      id: model.id,
      name: model.name,
      inputModalities: [...model.input],
      context: { contextWindow: model.contextWindow },
      ...(defaultMaxTokens === undefined ? {} : { defaultMaxTokens }),
      ...reasoning,
    }
  }

  override async *stream(options: GenerateOptions): AsyncIterable<StreamChunk> {
    if (options.stop !== undefined) {
      throw new LlmError('llm-commandcode does not support GenerateOptions.stop', 'UNSUPPORTED_OPTION')
    }
    yield* this.dispatch(options, this.nextCallSequence())
  }

  private async *streamWithSnapshot(options: GenerateOptions, snapshot: CommandCodeCallSnapshot, seq: number): AsyncIterable<StreamChunk> {
    yield* this.dispatch(options, seq, snapshot)
  }

  private async *dispatch(options: GenerateOptions, seq: number, prepared?: CommandCodeCallSnapshot): AsyncIterable<StreamChunk> {
    const captured = prepared ?? { generation: this.options.accountGeneration?.() ?? 0, config: structuredClone(this.options.config()) }
    const routeSessionId = options.sessionId === undefined ? undefined : String(options.sessionId) || undefined
    const sessionId = ccSessionValue(routeSessionId)
    const sessionAccount = routeSessionId
      ? this.options.sessionAccount?.(routeSessionId, captured.config) : undefined
    using whole = deadline(options.signal, captured.config.requestTimeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS, 'LLM_REQUEST_TIMEOUT')
    try {
      if (this.source === 'free') {
        whole.signal.throwIfAborted()
        this.freeChannel.assertReady(captured.config)
      }
      const snapshot = prepared ?? {
        generation: captured.generation,
        ...await this.modelSnapshot(options.model, whole.signal, captured.config),
      }
      for await (const chunk of this.streamAccounts({ ...options, signal: whole.signal }, { ...snapshot, sessionId, routeSessionId, sessionAccount }, seq)) {
        yield chunk
      }
    } catch (error) {
      if (timeoutOf(whole.signal, 'LLM_REQUEST_TIMEOUT')) {
        throw new LlmError('commandcode whole request timeout', 'TIMEOUT', { cause: error })
      }
      if (options.signal?.aborted) {
        yield { type: 'finish', reason: { kind: 'aborted', failure: { code: 'ABORTED', message: 'commandcode request aborted by caller' } } }
        return
      }
      throw error
    }
  }

  private recordTurnUsage(
    snapshot: CommandCodeDispatchSnapshot,
    accountRef: string,
    usage: Extract<StreamChunk, { type: 'usage' }>['usage'] | undefined,
  ): void {
    if (!this.options.onUsageRecorded) return
    const ccModel = catalogCcModel(snapshot.catalog, snapshot.model)
    const account = accountsOf(snapshot.config).find(entry => entry.apiKeyEnv === accountRef)
    const plan = accountPlanOf(account, snapshot.config.plan ?? DEFAULT_CC_PLAN)
    const price = effectiveModelPrice(ccModel, plan)
    const isFree = this.source === 'free' || isFreePrice(price) || /:free$/i.test(snapshot.model.id)
    const inputTokens = usage?.inputTokens ?? 0
    const outputTokens = usage?.outputTokens ?? 0
    const cacheReadTokens = usage?.cacheReadTokens ?? 0
    const cacheWriteTokens = usage?.cacheWriteTokens ?? 0
    let costUsd = 0
    if (!isFree && price) {
      const multiplier = evaluatePriceMultiplier(ccModel.pricingMultipliers)
      const cacheReadRate = price.cacheRead > 0 ? price.cacheRead : price.input
      costUsd = (
        inputTokens * price.input
        + outputTokens * price.output
        + cacheReadTokens * cacheReadRate
        + cacheWriteTokens * price.cacheWrite
      ) / 1_000_000 * multiplier
    }
    const modelMonthlyUsd = resolvePlanMonthlyUsd(ccModel, plan)
    observe(() => this.options.onUsageRecorded?.({
      accountRef,
      provider: this.source === 'main' ? PROVIDER_ID : FREE_PROVIDER_ID,
      model: snapshot.model.id,
      isFree,
      plan,
      inputTokens,
      outputTokens,
      cacheReadTokens,
      cacheWriteTokens,
      costUsd,
      ...(modelMonthlyUsd === undefined ? {} : { modelMonthlyUsd }),
    }))
  }

  private async *streamAccounts(options: GenerateOptions, snapshot: CommandCodeDispatchSnapshot, seq: number): AsyncIterable<StreamChunk> {
    if (this.source === 'free' && !freeReusesSavedKeys(snapshot.config)) {
      observe(() => this.options.onFreeCredentialWithheld?.({
        reason: 'unbound-free-endpoint',
        freeBaseURL: endpointOrigin(snapshot.config.freeBaseURL),
      }))
      yield* this.requestExecutor.stream(options, {
        config: snapshot.config,
        model: snapshot.model,
        provider: snapshot.catalog.provider,
        sessionId: snapshot.sessionId,
        apiKey: 'public',
      })
      return
    }
    const accounts = accountsOf(snapshot.config)
    if (accounts.length === 0) {
      throw new LlmError('Command Code has no accounts; add a Command Code Studio API key in settings', 'MISSING_CREDENTIAL')
    }
    const preferred = snapshot.sessionAccount?.ref ?? accountRefOf(snapshot.config)
    const ordered = snapshot.config.autoSwitch
      ? [...new Set([preferred, ...accounts.map(account => account.apiKeyEnv)])]
      : [preferred]

    const now = Date.now()
    const gateway = assertBaseURL(this.source === 'main' ? snapshot.config.baseURL : snapshot.config.freeBaseURL,
      this.source === 'main' ? 'baseURL' : 'freeBaseURL')
    this.pruneRejectedKeys(now)
    const usable = ordered.filter(ref => now >= (this.rejectedKeys.get(ref)?.get(gateway)?.until ?? 0))
    const candidates = this.accountCandidates(snapshot.config, ordered, usable, options.signal)
    let candidate = await candidates.next()
    if (candidate.done) {
      throw new LlmError('Command Code has no configured API key; add one in Command Code settings', 'MISSING_CREDENTIAL')
    }

    let switchReason: CcAccountSwitch['reason'] | undefined
    let failedRef: string | undefined
    while (!candidate.done) {
      const { ref, apiKey, credentialVersion, skippedRef } = candidate.value
      let emitted = false
      let usage: Extract<StreamChunk, { type: 'usage' }> | undefined
      let retry = false
      const retryFailure = async (failure: { code: string; providerRetryAfterMs?: number } | undefined): Promise<boolean> => {
        const reason = accountFallback({
          failure,
          emitted,
          totalTokens: usage?.usage.totalTokens ?? 0,
          aborted: options.signal?.aborted === true,
          hasNext: snapshot.config.autoSwitch === true,
        })
        const rejectionTtlMs = failure ? gatewayKeyRejectionTtlMs(failure) : undefined
        if (!emitted && !options.signal?.aborted && !usage?.usage.totalTokens && rejectionTtlMs !== undefined
          && credentialVersion === (this.credentialVersions.get(ref) ?? 0)) {
          const rejectionReason = (failure?.code === 'RATE_LIMIT' || failure?.code === 'FREE_RATE_LIMIT') ? 'rate-limit'
            : (failure?.code === 'QUOTA' || failure?.code === 'FREE_QUOTA') ? 'quota' : 'credential'
          this.rememberRejectedKey(ref, gateway, rejectionTtlMs, rejectionReason)
        }
        if (!reason || !failure) return false
        if (snapshot.config.autoSwitch) {
          const next = await candidates.next()
          if (!next.done) {
            switchReason ??= reason
            failedRef ??= ref
            candidate = next
            return true
          }
        }
        return false
      }
      const announce = (): void => {
        if (emitted) return
        const serving = ref
        const skippedMain = skippedRef === preferred ? this.rejectedKeys.get(preferred)?.get(gateway) : undefined
        const replaced = skippedMain ? preferred : failedRef ?? skippedRef ?? preferred
        const notice: CcAccountSwitch | undefined = serving === preferred ? undefined : {
          fromRef: replaced,
          toRef: serving,
          reason: skippedMain?.reason ?? switchReason ?? this.rejectedKeys.get(replaced)?.get(gateway)?.reason ?? 'credential',
          at: Date.now(),
        }
        observe(() => this.options.onAccountSettled?.({
          seq, generation: snapshot.generation, config: snapshot.config, ref: serving, notice,
          ...(snapshot.sessionAccount ? { sessionId: snapshot.routeSessionId, sessionRevision: snapshot.sessionAccount.revision } : {}),
        }))
        observe(() => this.options.onAccountSwitch?.(notice, snapshot.config, seq))
      }
      try {
        for await (const chunk of this.requestExecutor.stream(options, {
          config: { ...snapshot.config, apiKeyEnv: ref },
          model: snapshot.model, provider: snapshot.catalog.provider, sessionId: snapshot.sessionId,
          ...(apiKey === undefined ? {} : { apiKey }),
        })) {
          if (chunk.type === 'usage') { usage = chunk; continue }
          if (chunk.type === 'finish') {
            const failure = chunk.reason.kind === 'error' ? chunk.reason.failure : undefined
            if (await retryFailure(failure)) { retry = true; break }
            if (chunk.reason.kind === 'stop' || chunk.reason.kind === 'tool-calls' || chunk.reason.kind === 'max-tokens') {
              announce()
              this.recordTurnUsage(snapshot, ref, usage?.usage)
            } else if (usage && (usage.usage.totalTokens ?? 0) > 0) {
              this.recordTurnUsage(snapshot, ref, usage.usage)
            }
            if (usage) yield usage
            yield chunk
            return
          }
          announce()
          emitted = true
          yield chunk
        }
        if (!retry) return
      } catch (error) {
        if (!await retryFailure(error instanceof LlmError ? error : undefined)) throw error
      }
    }
  }

  private async *accountCandidates(config: CommandCodeConfig, ordered: readonly string[], usable: readonly string[], signal?: AbortSignal): AsyncGenerator<AccountCandidate> {
    if (this.source === 'main') {
      const refs = usable.length > 0 ? usable : ordered
      const skippedRef = ordered.find(ref => !refs.includes(ref))
      for (const ref of refs) yield { ref, skippedRef, credentialVersion: this.credentialVersions.get(ref) ?? 0 }
      return
    }
    const groups = config.autoSwitch ? [usable, ordered.filter(ref => !usable.includes(ref))] : [ordered]
    for (const refs of groups) {
      let found = false
      const skippedRef = refs === usable ? ordered.find(ref => !usable.includes(ref)) : undefined
      for (const ref of refs) {
        const credentialVersion = this.credentialVersions.get(ref) ?? 0
        let apiKey: string | undefined
        {
          using preparation = deadline(signal, config.requestPreparationTimeoutMs ?? DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS, 'LLM_PREPARATION_TIMEOUT')
          try {
            apiKey = await waitWithSignal(() => this.options.resolveApiKey({ ...config, apiKeyEnv: ref }, preparation.signal), preparation.signal)
          } catch (error) {
            if (timeoutOf(preparation.signal, 'LLM_PREPARATION_TIMEOUT')) throw new LlmError('commandcode-free credential preparation timeout', 'TIMEOUT', { cause: error })
            if (!(error instanceof LlmError) || !['MISSING_CREDENTIAL', 'INVALID_CREDENTIAL'].includes(error.code)) throw error
          }
        }
        if (!apiKey?.trim()) continue
        found = true
        yield { ref, apiKey, credentialVersion, skippedRef }
        if (!config.autoSwitch) return
      }
      if (found) return
    }
  }

  private pruneRejectedKeys(now: number): void {
    for (const [ref, gateways] of this.rejectedKeys) {
      for (const [gateway, { until }] of gateways) if (now >= until) gateways.delete(gateway)
      if (gateways.size === 0) this.rejectedKeys.delete(ref)
    }
  }

  private rememberRejectedKey(ref: string, gateway: string, ttlMs: number, reason: CcAccountSwitch['reason']): void {
    const now = Date.now()
    this.pruneRejectedKeys(now)
    const rejected = this.rejectedKeys.get(ref) ?? new Map()
    rejected.set(gateway, { until: now + ttlMs, reason })
    this.rejectedKeys.set(ref, rejected)
    while (this.rejectedKeys.size > MAX_REJECTED_KEY_REFS) {
      const oldest = this.rejectedKeys.keys().next().value
      if (oldest === undefined || oldest === ref) break
      this.rejectedKeys.delete(oldest)
    }
  }

  forgetRejectedKey(ref: string): void {
    this.credentialEpoch += 1
    this.credentialVersions.set(ref, this.credentialEpoch)
    this.rejectedKeys.delete(ref)
    this.pruneCredentialVersions()
  }

  private pruneCredentialVersions(): void {
    if (this.credentialVersions.size <= MAX_CREDENTIAL_VERSIONS) return
    const roster = new Set(accountsOf(this.options.config()).map(account => account.apiKeyEnv))
    for (const ref of this.credentialVersions.keys()) {
      if (this.credentialVersions.size <= MAX_CREDENTIAL_VERSIONS) return
      if (!roster.has(ref)) this.credentialVersions.delete(ref)
    }
    while (this.credentialVersions.size > MAX_CREDENTIAL_VERSIONS) {
      const oldest = this.credentialVersions.keys().next().value
      if (oldest === undefined) break
      this.credentialVersions.delete(oldest)
    }
  }
}
