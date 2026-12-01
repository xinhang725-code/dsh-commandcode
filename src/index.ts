/** Host plugin composition, route lifecycle, ledger wiring and remote registration. */
import type {} from '@deepseek-ai/dsh-fs'
import type {} from '@deepseek-ai/dsh-settings'
import type {} from '@deepseek-ai/dsh-typert-registry'
import type { Context } from '@deepseek-ai/cordis'
import { launchEnvironmentOf } from '@deepseek-ai/dsh-launch-environment'
import { credentialRef } from '@deepseek-ai/dsh-credentials'
import {
  LlmError,
  resolveImageAttachmentAccess,
  type AdapterRegistrationHandle,
  type DirectoryRegistrationHandle,
  type LlmConfigurableProvider,
  type LlmModelDiscoveryRequest,
} from '@deepseek-ai/dsh-llm'
import { CommandCodeAdapter } from './adapter.ts'
import {
  DEFAULT_BASE_URL,
  DEFAULT_FREE_BASE_URL,
  DISPLAY_NAME,
  PROVIDER_ID,
  FREE_DISPLAY_NAME,
  FREE_PROVIDER_ID,
  discoverCatalogModels,
  CcModelsService,
  CcCatalogManager,
} from './catalog.ts'
import {
  Config,
  readConfig,
  type LiveConfig,
  type CommandCodeConfig,
  installHostSettings,
  validateCcConfig,
} from './config.ts'
import { CcUsageService, CcAccountManager, CcAccountsService } from './accounts.ts'
import { CcAnalyticsService } from './analytics.ts'
import { UsageLedger } from './usage-ledger.ts'
import { resolveActiveCcPlan } from './model-badge.ts'
import {
  accountsOf,
  accountRefOf,
  DEFAULT_ACCOUNT_REF,
  PROFILE_ENTRY_ID,
  SETTINGS_NAMESPACE,
  ccRemote,
} from './contracts.ts'
import { ProxyTransport } from './transport.ts'
import type { SessionId } from '@deepseek-ai/dsh-api-remotes/client'

declare module '@deepseek-ai/cordis' {
  interface Events {
    'api-session/removed'(sessionId: SessionId): void
    'loader/volatile-update'(paths: readonly (readonly string[])[]): void
    'llm/models-updated'(provider: string): void
  }
}

export { CommandCodeAdapter } from './adapter.ts'
export type { CommandCodeAdapterOptions, CommandCodeImageAccess, CcAccountSettlement } from './adapter.ts'
export {
  DEFAULT_BASE_URL,
  DEFAULT_FREE_BASE_URL,
  DISPLAY_NAME,
  PROVIDER_ID,
  FREE_DISPLAY_NAME,
  FREE_PROVIDER_ID,
  CommandCodeCatalog,
  discoverCatalogModels,
  readLiveModelIds,
} from './catalog.ts'
export { Config, PlainConfig, assertBaseURL } from './config.ts'
export { assertProxyURL } from './contracts.ts'
export type { CommandCodeConfig } from './config.ts'
export { UsageLedger } from './usage-ledger.ts'

export const name = 'llm-commandcode'

export const inject = ['llm']

export const NS = SETTINGS_NAMESPACE

const MODELS_DISPLAY_NAME = 'Command Code'
const FREE_MODELS_DISPLAY_NAME = 'Command Code Free'
const NATIVE_AUTH = Object.freeze({ env: Object.freeze([DEFAULT_ACCOUNT_REF, 'CMD_API_KEY']), oauth: false })

function resolveSettingsNamespace(ctx: Context): string {
  const id = (ctx as { fiber?: { entry?: { options?: { id?: unknown } } } }).fiber?.entry?.options?.id
  return typeof id === 'string' && id.length > 0 ? id : PROFILE_ENTRY_ID
}

const LEGAL_API_KEY = /^[\x21-\x7E]+$/

function assertUsableApiKey(raw: string, pkg: string, ref: string): string {
  const value = raw.trim()
  if (value.length === 0) {
    throw new LlmError(
      `${pkg}: the API key resolved from ${ref} is blank; set ${ref} to the raw Command Code API key or export it in the launching environment`,
      'INVALID_CREDENTIAL',
    )
  }
  if (!LEGAL_API_KEY.test(value)) {
    throw new LlmError(
      `${pkg}: the API key resolved from ${ref} contains characters no HTTP header can carry; set ${ref} to the raw key alone`,
      'INVALID_CREDENTIAL',
    )
  }
  return value
}

export function apply(ctx: Context, raw?: CommandCodeConfig | LiveConfig): void {
  const config = raw && typeof raw.enabled === 'object' ? raw as LiveConfig : Config(raw)
  const entry = readConfig(config)
  validateCcConfig(entry)
  const current = (): CommandCodeConfig => readConfig(config)

  const resolveApiKey = async (cfg: CommandCodeConfig = current()): Promise<string | undefined> => {
    const ref = accountRefOf(cfg)
    if (!accountsOf(cfg).some(account => account.apiKeyEnv === ref)) {
      throw new LlmError('Command Code has no selected account', 'MISSING_CREDENTIAL')
    }
    const credentials = ctx.get('credentials')
    const hit = credentials !== undefined
      ? (await credentials.resolve(credentialRef(ref)))?.value
      : (launchEnvironmentOf(ctx).get(ref)?.value ?? (ref === 'COMMAND_CODE_API_KEY' ? launchEnvironmentOf(ctx).get('CMD_API_KEY')?.value : undefined))
    if (hit !== undefined && hit.length > 0) return assertUsableApiKey(hit, name, ref)
    throw new LlmError(
      `llm-commandcode: no credential; the profile resolves ${ref}, which is not set — store ${ref} through Command Code settings or export it`,
      'MISSING_CREDENTIAL',
    )
  }

  registerCcRemotes(ctx)
  const ledger = new UsageLedger()
  const accountManager = new CcAccountManager(current, ctx.logger)
  ctx.on('api-session/removed', sessionId => accountManager.removeSession(String(sessionId)))
  ctx.plugin(CcAccountsService, { manager: accountManager })
  ctx.inject(['settings', 'credentials'], ready => {
    ready.effect(() => accountManager.connect(ready.settings, ready.credentials))
    ready.on('settings/document-updated', ns => { if (ns === PROFILE_ENTRY_ID) accountManager.settingsChanged() })
  })

  const transport = new ProxyTransport()
  ctx.effect(() => () => transport.dispose())

  ctx.plugin(CcUsageService, {
    usageEndpointURL: () => current().usageEndpointURL,
    proxyURL: () => current().proxyURL,
    transport,
    ledger,
    resolveApiKey: (ref?: string) => resolveApiKey({ ...current(), apiKeyEnv: ref ?? current().apiKeyEnv }),
    activeRef: () => accountRefOf(current()),
    accountRefs: () => accountsOf(current()).map(account => account.apiKeyEnv),
    lastSwitch: () => accountManager.lastSwitch(),
  })

  const logger = {
    fallback: ({ url, error }: { url: string; error: unknown; kept: number }): void => {
      ctx.logger.warn(`llm-commandcode: could not refresh ${url}; using last-known model data (${String(error)})`)
    },
    omitted: (ids: readonly string[]): void => {
      ctx.logger.warn(`llm-commandcode: gateway models with unusable declarations: ${ids.join(', ')}`)
    },
  }

  const settingsNs = resolveSettingsNamespace(ctx)
  const directoryEntriesOf = (cfg: CommandCodeConfig): LlmConfigurableProvider[] => {
    const entries: LlmConfigurableProvider[] = [{
      provider: PROVIDER_ID,
      displayName: MODELS_DISPLAY_NAME,
      settingsNs,
      settingsPath: [],
      declared: false,
      defaultBaseURL: DEFAULT_BASE_URL,
      nativeAuth: NATIVE_AUTH,
    }]
    if (cfg.enabled && cfg.freeEnabled) {
      entries.push({
        provider: FREE_PROVIDER_ID,
        displayName: FREE_MODELS_DISPLAY_NAME,
        settingsNs,
        settingsPath: [],
        declared: false,
        defaultBaseURL: DEFAULT_FREE_BASE_URL,
        nativeAuth: NATIVE_AUTH,
      })
    }
    return entries
  }
  const directoryKeyOf = (cfg: CommandCodeConfig): string => JSON.stringify([cfg.enabled, cfg.freeEnabled])
  let directoryKey = directoryKeyOf(current())
  let directoryRegistration: DirectoryRegistrationHandle | undefined
  if (typeof ctx.llm.registerConfigurableProviders === 'function') {
    try {
      directoryRegistration = ctx.llm.registerConfigurableProviders(directoryEntriesOf(current()))
    } catch (error: unknown) {
      ctx.logger.error(`llm-commandcode: not registering configurable providers (${String(error)})`)
    }
  }

  let registration: AdapterRegistrationHandle | undefined
  let freeRegistration: AdapterRegistrationHandle | undefined
  const warnedModelSettings = new Set<string>()
  const refreshPickers = (): void => {
    registration?.replace([PROVIDER_ID])
    freeRegistration?.replace([FREE_PROVIDER_ID])
  }
  let callSequence = 0
  const withheldFreeEndpoints = new Set<string>()
  const catalogs = new CcCatalogManager({
    transport, onFallback: logger.fallback, onOmitted: logger.omitted,
    onWarning: warning => { ctx.logger.warn(`llm-commandcode: ${warning}`) },
    onRefresh: refreshPickers,
  })

  const adapterOptions = {
    transport,
    config: () => current(),
    resolveApiKey,
    accountGeneration: () => accountManager.capture(),
    sessionAccount: (sessionId: string, cfg: CommandCodeConfig) => accountManager.sessionAccount(sessionId, cfg),
    nextCallSequence: () => ++callSequence,
    onAccountSettled: (event: import('./adapter.ts').CcAccountSettlement) => { accountManager.settle(event) },
    onUsageRecorded: (record: import('./usage-ledger.ts').UsageLedgerRecord) => {
      void ledger.record(record).catch(() => {
        ctx.logger.warn('llm-commandcode: could not persist usage ledger record')
      })
    },
    imageAccess: {
      resolveAttachments: () => ctx.get('attachments'),
      resolveImageAccess: (attachments: import('@deepseek-ai/dsh-attachment').AttachmentStore, ref: import('@deepseek-ai/dsh-attachment').ImageAttachmentRef) => resolveImageAttachmentAccess(
        attachments,
        hostPath => ctx.get('fs')?.processPathFromHostPath(hostPath),
        ref,
      ),
    },
    onFreeCredentialWithheld: (detail: { reason: 'unbound-free-endpoint'; freeBaseURL: string }) => {
      if (withheldFreeEndpoints.has(detail.freeBaseURL)) return
      if (withheldFreeEndpoints.size >= 8) withheldFreeEndpoints.clear()
      withheldFreeEndpoints.add(detail.freeBaseURL)
      ctx.logger.info(`llm-commandcode: not reusing saved credentials for the Free endpoint ${detail.freeBaseURL}; using public access`)
    },
    onReplayDegrade: (reason: string) => {
      ctx.logger.warn(`llm-commandcode: unusable replay state on assistant history; sending provider-neutral content (${reason})`)
    },
    onBadgeStale: () => {
      ctx.emit('llm/models-updated', PROVIDER_ID)
      ctx.emit('llm/models-updated', FREE_PROVIDER_ID)
    },
    onModelWarning: (detail: { model: string; reason: string }) => {
      const key = detail.model + '\u0000' + detail.reason
      if (warnedModelSettings.has(key)) return
      if (warnedModelSettings.size >= 64) warnedModelSettings.clear()
      warnedModelSettings.add(key)
      ctx.logger.warn(`llm-commandcode: model "${detail.model}": ${detail.reason}`)
    },
  }

  const adapter = new CommandCodeAdapter({ ...adapterOptions, source: 'main', catalog: cfg => catalogs.forConfig(cfg, 'main') })
  const freeAdapter = new CommandCodeAdapter({ ...adapterOptions, source: 'free', catalog: cfg => catalogs.forConfig(cfg, 'free') })

  ctx.plugin(CcModelsService, {
    catalog: () => catalogs.forConfig(current(), 'main'),
    freeCatalog: () => {
      const cfg = current()
      return cfg.freeEnabled ? catalogs.forConfig(cfg, 'free') : undefined
    },
    config: current,
    transport,
    onRefresh: refreshPickers,
  })

  ctx.plugin(CcAnalyticsService, {
    ledger,
    accountRefs: () => accountsOf(current()).map(account => account.apiKeyEnv),
  })

  const pickerVisibilityOf = (): string => JSON.stringify([
    current().modelVisibility ?? {},
    current().modelLimits ?? {},
    current().baseURL,
    current().freeBaseURL,
    current().proxyURL,
    current().showModelMultiplier !== false,
    resolveActiveCcPlan(current()),
  ])
  let pickerVisibility = pickerVisibilityOf()
  const retryPolicyOf = (): string => JSON.stringify(current().retryPolicy ?? null)
  let retryPolicyKey = retryPolicyOf()

  const applyRoute = (configured: boolean): void => {
    for (const source of ['main', 'free'] as const) {
      const id = source === 'main' ? PROVIDER_ID : FREE_PROVIDER_ID
      const handle = source === 'main' ? registration : freeRegistration
      const active = current().enabled && (source === 'free' ? current().freeEnabled : configured)
      if (active && !handle) {
        try {
          const next = ctx.llm.registerAdapter([id], source === 'main' ? adapter : freeAdapter)
          if (source === 'main') registration = next
          else freeRegistration = next
          ctx.logger.info(`llm-commandcode: route "${id}" registered as ${source === 'main' ? DISPLAY_NAME : FREE_DISPLAY_NAME}`)
        } catch (error) { ctx.logger.error(`llm-commandcode: not registering the "${id}" route (${String(error)})`) }
      } else if (!active && handle) {
        handle()
        if (source === 'main') registration = undefined
        else freeRegistration = undefined
      }
    }
  }

  const syncFreeRoute = (): void => {
    const active = current().enabled && current().freeEnabled
    if (active && !freeRegistration) {
      try {
        freeRegistration = ctx.llm.registerAdapter([FREE_PROVIDER_ID], freeAdapter)
        ctx.logger.info(`llm-commandcode: route "${FREE_PROVIDER_ID}" registered as ${FREE_DISPLAY_NAME}`)
      } catch (error) { ctx.logger.error(`llm-commandcode: not registering the "${FREE_PROVIDER_ID}" route (${String(error)})`) }
    } else if (!active && freeRegistration) {
      freeRegistration()
      freeRegistration = undefined
      ctx.logger.info(`llm-commandcode: route "${FREE_PROVIDER_ID}" withdrawn (Free channel disabled)`)
    }
  }

  let routeCheck = 0
  let selectedRef = accountRefOf(current())
  const syncRoute = (): void => {
    const check = ++routeCheck
    const cfg = current()
    accountManager.capture()
    const visibility = pickerVisibilityOf()
    const nextRetryPolicy = retryPolicyOf()
    const nextDirectoryKey = directoryKeyOf(cfg)
    const visibilityChanged = pickerVisibility !== visibility
    const retryPolicyChanged = retryPolicyKey !== nextRetryPolicy
    if (nextDirectoryKey !== directoryKey) {
      directoryKey = nextDirectoryKey
      try {
        directoryRegistration?.replace(directoryEntriesOf(cfg))
      } catch (error: unknown) {
        ctx.logger.error(`llm-commandcode: could not update configurable providers (${String(error)})`)
      }
    }
    if (visibilityChanged) {
      pickerVisibility = visibility
      refreshPickers()
    } else if (retryPolicyChanged) {
      registration?.replace([PROVIDER_ID])
    }
    retryPolicyKey = nextRetryPolicy
    const credentials = ctx.get('credentials')
    const selected = accountRefOf(cfg)
    if (selected !== selectedRef) {
      selectedRef = selected
      adapter.forgetRejectedKey(selected)
      freeAdapter.forgetRejectedKey(selected)
    }
    const refs = accountsOf(cfg).map(account => account.apiKeyEnv)
    if (!cfg.enabled) { applyRoute(false); return }
    syncFreeRoute()
    if (credentials === undefined) {
      applyRoute(refs.some(ref => {
        const env = launchEnvironmentOf(ctx)
        const value = env.get(ref)?.value ?? (ref === 'COMMAND_CODE_API_KEY' ? env.get('CMD_API_KEY')?.value : undefined)
        if (!value) return false
        try { return Boolean(assertUsableApiKey(value, name, ref)) } catch { return false }
      }))
      return
    }
    const checkCredential = async (ref: string): Promise<boolean> => {
      const info = await credentials.describe(credentialRef(ref))
      if (!info.configured) return false
      try { return Boolean(await resolveApiKey({ ...cfg, apiKeyEnv: ref })) }
      catch (error) {
        if (error instanceof LlmError && ['MISSING_CREDENTIAL', 'INVALID_CREDENTIAL'].includes(error.code)) return false
        throw error
      }
    }
    let remaining = refs.length, usable = false, failed = false
    if (remaining === 0) applyRoute(false)
    for (const ref of refs) void checkCredential(ref).then(configured => {
      if (check !== routeCheck) return
      usable ||= configured
      if (usable) applyRoute(true)
    }).catch((error: unknown) => {
      failed = true
      if (check === routeCheck) ctx.logger.error(`llm-commandcode: credential check failed; keeping the previous route state (${String(error)})`)
    }).finally(() => {
      remaining--
      if (remaining === 0 && check === routeCheck && !usable && !failed) applyRoute(false)
    })
  }
  syncRoute()

  let undiscover: () => void = () => {}
  try {
    undiscover = ctx.llm.registerModelDiscovery(settingsNs, async (request: LlmModelDiscoveryRequest, signal?: AbortSignal) => {
      if (request.provider !== PROVIDER_ID && request.provider !== FREE_PROVIDER_ID
        && !isOfficialEndpoint(request.baseURL)) {
        throw new LlmError(
          'llm-commandcode discovers only Command Code endpoints; enter this provider\'s models by hand',
          'DISCOVERY_UNSUPPORTED',
        )
      }
      const source = request.provider === FREE_PROVIDER_ID ? 'free' : 'main'
      const cfg = current()
      if (source === 'free' && !cfg.freeEnabled) {
        throw new LlmError(
          'llm-commandcode: the Free channel is disabled; enable it in Command Code → Overview',
          'DISCOVERY_UNSUPPORTED',
        )
      }
      return discoverCatalogModels(catalogs.forConfig(cfg, source), signal)
    })
  } catch (error: unknown) {
    ctx.logger.error(`llm-commandcode: not registering model discovery for "${settingsNs}" (${String(error)})`)
  }

  ctx.effect(() => () => {
    registration?.()
    registration = undefined
    freeRegistration?.()
    freeRegistration = undefined
    directoryRegistration?.()
    directoryRegistration = undefined
    undiscover()
    return Promise.all([adapter.dispose(), freeAdapter.dispose()]).then(() => {})
  })

  installHostSettings(ctx)
  ctx.on('loader/volatile-update', syncRoute)

  ctx.inject(['credentials'], (credentialsCtx) => {
    credentialsCtx.on('credentials/reference-updated', (ref) => {
      adapter.forgetRejectedKey(ref)
      freeAdapter.forgetRejectedKey(ref)
      if (accountsOf(current()).some(account => account.apiKeyEnv === ref)) { accountManager.credentialChanged(); syncRoute() }
    })
    syncRoute()
  })
}

export function registerCcRemotes(ctx: Context): void {
  ctx.inject(['typert'], scope => {
    scope.effect(() => scope.typert.register({
      package: ccRemote.package, face: 'host', schemas: [],
      model: { services: [], events: [], objects: [] }, invocations: ccRemote.descriptors,
    }))
  })
}

function isOfficialEndpoint(raw: string | undefined): boolean {
  try { return raw !== undefined && new URL(raw).hostname === 'api.commandcode.ai' } catch { return false }
}
