/** Browser registration for settings, the sidebar console page, conversation usage and quota. */
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-model-selection/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { Context as ClientContext, Context } from '@deepseek-ai/cordis'
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client'
import { createElement, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  DEFAULT_SHOW_MODEL_MULTIPLIER,
  PROFILE_ENTRY_ID,
  type ConnectionProbeInput,
  type ConnectionProbeResult,
  type CcModelCatalog,
  type CcUsage,
  type CcSessionAccount,
  type UsageCalibrationInput,
  type AnalyticsQuery,
  type AnalyticsReport,
  type AnalyticsExport,
  ccRemote,
  accountsOf,
} from '../contracts.ts'
import type { SessionId } from '@deepseek-ai/dsh-api-remotes/client'
import { CommandCodeSection, type CommandCodeSectionInjected } from './Section.tsx'
import { CcRowIcon } from './CcMark.tsx'
import { CcPage } from './pages/Page.tsx'
import { setPageTab } from './pages/nav.ts'
import type { PageInjected, PageReaders, PageTab } from './pages/types.ts'
import {
  PAGE_PANEL_ID,
  PAGE_SIDEBAR_ORDER,
  SETTINGS_MODELS_PROVIDER_CARD_SLOT,
  SETTINGS_SECTION_ID,
  type CcLayoutService,
} from './host-slots.ts'
import { installSettingsNavIcon } from './settings-nav-icon.tsx'
import { ModelsProviderCard, openCommandCodeSettingsSection } from './ModelsProviderCard.tsx'
import { ModelLabel } from './ModelLabel.tsx'
import { createSharedModelCatalog, type SharedModelCatalog } from './model-catalog-store.ts'
import { createSharedUsageStore, type SharedUsageStore } from './usage-store.ts'
import {
  CommandCodeSectionController,
  type CommandCodeSettings,
  type ExecuteAccountCommand,
} from './controller.ts'
import { en, zh, type CommandCodeKey } from './presentation.ts'
import { UsagePill, SidebarQuota, type UsagePillProps } from './UsagePill.tsx'
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface SlotMap {
    'sidebar.footer.action': { kind: 'list'; scope: 'root'; owner: { wide: boolean } }
  }

  interface LocaleNamespaceMap {
    /** The Command Code settings page and console page copy. */
    'settings.commandcode': keyof typeof en
  }
}

/** Dictionary namespace owned by this plugin. */
const NS = 'settings.commandcode'

export type { CommandCodeSectionProps } from './Section.tsx'

export type { CommandCodeSectionState, CommandCodeSettings } from './controller.ts'

export { COMMAND_CODE_NS } from './controller.ts'

export type { CommandCodeKey } from './presentation.ts'

export { PAGE_PANEL_ID, PAGE_SIDEBAR_ORDER } from './host-slots.ts'

export type { PageTab } from './pages/types.ts'

export { setPageTab } from './pages/nav.ts'

export const inject = ['slots', 'locale', 'remote', 'remote.credentials']

export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'llm-commandcode: copy dictionaries')
  const modelsReady = ctx.remote.$mount(ccRemote)
  ctx.effect(async () => await modelsReady)
  ctx.inject(['configForms', 'remote.commandCodeModels'], child => {
    mountSettings(child, child.configForms.get<CommandCodeSettings>(PROFILE_ENTRY_ID), modelsReady)
  })
}

function mountSettings(ctx: ClientContext, scope: ConfigForm<CommandCodeSettings>, modelsReady: Promise<unknown>): void {
  const executeAccountCommand = accountCommands(ctx)
  const endpointKey = (): string => {
    const value = scope.getSnapshot().value
    return JSON.stringify([value?.baseURL ?? '', value?.freeBaseURL ?? '', value?.usageEndpointURL ?? '', value?.proxyURL ?? ''])
  }
  const { readers, usageStore } = createPageReaders(ctx, endpointKey)
  let layout: CcLayoutService | undefined
  ctx.inject(['layout'], child => { layout = (child as unknown as { layout: CcLayoutService }).layout })
  ctx.effect(() => () => { layout = undefined }, 'llm-commandcode: layout release')
  const openPage = (tab: PageTab = 'overview'): void => {
    setPageTab(tab)
    try {
      layout?.selectPanel(PAGE_PANEL_ID)
    } catch {
      // The tab choice is retained for when the slot declares.
    }
  }
  let readAccount: ((ref: string) => Promise<CcUsage>) | undefined
  let calibrateRemote: ((input: UsageCalibrationInput) => Promise<CcUsage>) | undefined
  ctx.inject(['remote.commandCodeUsage'], ready => {
    readAccount = async ref => {
      const shared = usageStore()
      if (shared) return shared.readAccount(ref, true)
      const result = await (ready as ClientContext).remote.commandCodeUsage.readAccount(ref)
      if (!result.ok) throw result.error
      return result.value
    }
    calibrateRemote = async input => {
      const shared = usageStore()
      if (shared?.calibrate) return shared.calibrate(input)
      const result = await (ready as ClientContext).remote.commandCodeUsage.calibrate(input)
      if (!result.ok) throw result.error
      return result.value
    }
  })
  const readModelsCatalog = async (): Promise<CcModelCatalog> => {
    await modelsReady
    const result = await ctx.remote.commandCodeModels.read()
    if (!result.ok) throw result.error
    sharedCatalog.publish(result.value, endpointKey())
    return result.value
  }
  const probeConnection = async (input: ConnectionProbeInput): Promise<ConnectionProbeResult> => {
    await modelsReady
    const probe = (ctx.remote.commandCodeModels as {
      probe?: (arg: ConnectionProbeInput) => Promise<import('@deepseek-ai/dsh-typert-protocol').RemoteResult<ConnectionProbeResult>>
    }).probe
    if (typeof probe !== 'function') throw new Error('Connection probe is unavailable in this session')
    const result = await probe(input)
    if (!result.ok) throw result.error
    return result.value
  }
  const sharedCatalog = createSharedModelCatalog(readModelsCatalog)
  const controller = new CommandCodeSectionController(scope, ctx, async () => {
    await modelsReady
    const result = await ctx.remote.commandCodeModels.read()
    if (result.ok) sharedCatalog.publish(result.value, endpointKey())
    return result
  }, async ref => {
    await modelsReady
    if (readAccount === undefined) throw new Error('Command Code account usage is unavailable in this session')
    return readAccount(ref)
  }, executeAccountCommand, async input => {
    await modelsReady
    if (calibrateRemote === undefined) throw new Error('Command Code usage calibration is unavailable in this session')
    return calibrateRemote(input)
  })
  ctx.effect(() => () => controller.dispose())
  const t = ctx.locale.bind(NS) as CommandCodeSectionInjected['t']
  const localeOf = (): string => ctx.locale.getLocale().active
  installSettingsNavIcon(ctx, () => t('nav'))
  registerModelLabel(ctx, scope, sharedCatalog, localeOf, t)
  const pageInjected = (): PageInjected => ({ ...controller.inject(), t, getLocale: localeOf, readers, openPage, probeConnection })
  let pageRegistered: () => boolean = () => false
  const injected = (): CommandCodeSectionInjected => ({
    ...controller.inject(), t, getLocale: localeOf, probeConnection,
    ...(pageRegistered() ? { openPage } : {}),
  })
  pageRegistered = registerSidebarPage(ctx, pageInjected, () => layout, scope)
  registerUsagePill(ctx, scope, undefined, readers, openPage, pageRegistered, readModelsCatalog, sharedCatalog)

  ctx.effect(() => {
    const refresh = (ref: string): void => {
      usageStore()?.invalidate(ref)
      controller.refreshCredential(ref)
    }
    const dispose = ctx.remote.$on('credentials/reference-updated', refresh)
    return () => { dispose() }
  }, 'llm-commandcode: pushed credential invalidations')

  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: SETTINGS_SECTION_ID,
    order: 20,
    label: () => t('nav'),
    inject: injected,
  }, CommandCodeSection))

  ctx.effect(() => ctx.slots.inject(SETTINGS_MODELS_PROVIDER_CARD_SLOT, () => ctx.slots.register({
    name: SETTINGS_MODELS_PROVIDER_CARD_SLOT,
    key: PROFILE_ENTRY_ID,
    inject: () => ({
      settings: scope,
      t,
      openSettings: () => openCommandCodeSettingsSection(ctx, () => t('nav')),
    }),
  }, ModelsProviderCard)), 'llm-commandcode: models provider card slot')
}

function createPageReaders(
  ctx: ClientContext,
  endpointKey?: () => string,
): { readers: PageReaders; usageStore: () => SharedUsageStore | undefined } {
  const readers: PageReaders = {}
  let sharedUsage: SharedUsageStore | undefined
  ctx.inject(['remote.commandCodeUsage'], usageScope => {
    const remote = (usageScope as ClientContext).remote
    const store = createSharedUsageStore({
      readActive: async () => {
        const result = await remote.commandCodeUsage.read()
        if (!result.ok) throw result.error
        return result.value
      },
      readAccount: async (ref: string) => {
        const result = await remote.commandCodeUsage.readAccount(ref)
        if (!result.ok) throw result.error
        return result.value
      },
      calibrate: async (input: UsageCalibrationInput) => {
        const result = await remote.commandCodeUsage.calibrate(input)
        if (!result.ok) throw result.error
        return result.value
      },
      ...(endpointKey ? { endpointKey } : {}),
    })
    sharedUsage = store
    readers.readUsage = (force?: boolean) => store.readActive(force)
    readers.readAccountUsage = (ref: string, force?: boolean) => store.readAccount(ref, force)
    readers.calibrateUsage = (input: UsageCalibrationInput) => store.calibrate!(input)
    usageScope.inject(['remote.commandCodeAnalytics'], analyticsScope => {
      readers.readAnalytics = async (query: AnalyticsQuery, signal?: AbortSignal) => {
        const result = await (analyticsScope as ClientContext).remote.commandCodeAnalytics.read(query, signal)
        if (!result.ok) throw result.error
        return result.value
      }
      readers.exportAnalytics = async (query: AnalyticsQuery, signal?: AbortSignal) => {
        const result = await (analyticsScope as ClientContext).remote.commandCodeAnalytics.exportCsv(query, signal)
        if (!result.ok) throw result.error
        return result.value
      }
    })
  })
  return { readers, usageStore: () => sharedUsage }
}

function registerSidebarPage(
  ctx: ClientContext,
  pageInjected: () => PageInjected,
  readLayout: () => CcLayoutService | undefined,
  readSettings: ConfigForm<CommandCodeSettings>,
): () => boolean {
  const t = ctx.locale.bind(NS) as CommandCodeSectionInjected['t']
  let slotReady = false
  let disposePair: (() => void) | undefined
  const teardown = (): void => {
    const dispose = disposePair
    disposePair = undefined
    if (dispose !== undefined) dispose()
  }
  const sync = (): void => {
    if (readSettings.getSnapshot().value?.sidebarEntry !== true) { teardown(); return }
    if (!slotReady || disposePair !== undefined) return
    const disposeMain = ctx.slots.register({
      name: 'main',
      key: PAGE_PANEL_ID,
      locale: NS,
      inject: pageInjected,
    }, CcPage)
    const disposeRow = ctx.slots.register({
      name: 'sidebar.panellist',
      id: PAGE_PANEL_ID,
      order: PAGE_SIDEBAR_ORDER,
      label: () => t('navLabel'),
      locale: NS,
    }, CcRowIcon)
    disposePair = () => {
      try {
        const current = readLayout()
        if (current?.panelInfo.getSnapshot().activePanelId === PAGE_PANEL_ID) current.selectPanel(null)
      } catch {
        // Panel may already be gone with the host column.
      }
      if (typeof disposeRow === 'function') disposeRow()
      if (typeof disposeMain === 'function') disposeMain()
    }
  }
  ctx.effect(() => ctx.slots.inject('sidebar.panellist', () => {
    slotReady = true
    sync()
    return () => { slotReady = false; teardown() }
  }), 'llm-commandcode: sidebar page slot')
  ctx.effect(() => {
    const unsubscribe = readSettings.subscribe(sync)
    sync()
    return () => { unsubscribe(); teardown() }
  }, 'llm-commandcode: sidebar page opt-in')
  return () => disposePair !== undefined
}

const MODEL_LABEL_SLOT_PRIORITY = 137
const MODEL_LABEL_SLOT_MAX_ATTEMPTS = 8

function isSlotPriorityCollision(error: unknown): boolean {
  return error instanceof Error && /already has a registration/i.test(error.message)
}

function warnModelLabel(ctx: ClientContext, message: string, error?: unknown): void {
  const logger = (ctx as { logger?: { warn?: (...args: unknown[]) => void } }).logger
  const prefix = `[dsh-commandcode] ${message}`
  if (typeof logger?.warn === 'function') {
    if (error !== undefined) logger.warn(prefix, error)
    else logger.warn(prefix)
    return
  }
  if (error !== undefined) console.warn(prefix, error)
  else console.warn(prefix)
}

function registerModelLabel(
  ctx: ClientContext,
  settings: ConfigForm<CommandCodeSettings>,
  catalog: SharedModelCatalog,
  getLocale: () => string,
  t: CommandCodeSectionInjected['t'],
): void {
  let slotReady = false
  let disposeLabel: (() => void) | undefined
  const teardown = (): void => {
    const dispose = disposeLabel
    disposeLabel = undefined
    if (dispose !== undefined) dispose()
  }
  const sync = (): void => {
    const value = settings.getSnapshot().value
    const active = value?.enabled !== false && (value?.showModelMultiplier ?? DEFAULT_SHOW_MODEL_MULTIPLIER)
    if (!active) { teardown(); return }
    if (!slotReady || disposeLabel !== undefined) return
    let lastError: unknown
    for (let attempt = 0; attempt < MODEL_LABEL_SLOT_MAX_ATTEMPTS; attempt += 1) {
      const priority = MODEL_LABEL_SLOT_PRIORITY + attempt
      try {
        const dispose = ctx.slots.register({
          name: 'conversation.input.model.label',
          priority,
          inject: () => ({ settings, catalog, getLocale, t }),
        }, ModelLabel)
        disposeLabel = typeof dispose === 'function' ? dispose : () => {}
        if (attempt > 0) {
          warnModelLabel(
            ctx,
            `conversation.input.model.label priority ${MODEL_LABEL_SLOT_PRIORITY} already taken; registered at yielding priority ${priority}`,
          )
        }
        return
      } catch (error) {
        lastError = error
        if (isSlotPriorityCollision(error) && attempt + 1 < MODEL_LABEL_SLOT_MAX_ATTEMPTS) continue
        break
      }
    }
    disposeLabel = undefined
    warnModelLabel(
      ctx,
      'failed to register conversation.input.model.label; model multiplier badge disabled:',
      lastError,
    )
  }
  ctx.effect(() => ctx.slots.inject('conversation.input.model.label', () => {
    slotReady = true
    sync()
    return () => { slotReady = false; teardown() }
  }), 'llm-commandcode: model label slot')
  ctx.effect(() => {
    const unsubscribe = settings.subscribe(sync)
    sync()
    return () => { unsubscribe(); teardown() }
  }, 'llm-commandcode: model label opt-in')
}

export function accountCommands(ctx: Context): ExecuteAccountCommand {
  const unavailable: ExecuteAccountCommand = async () => 'unknown'
  let execute = unavailable
  ctx.inject(['remote.commandCodeAccounts'], ready => {
    ready.effect(() => {
      const connected: ExecuteAccountCommand = async command => {
        const result = await ready.remote.commandCodeAccounts.execute(command)
        return result.ok ? result.value : 'unknown'
      }
      execute = connected
      return () => { if (execute === connected) execute = unavailable }
    })
  })
  return command => execute(command)
}

export function registerUsagePill(
  ctx: Context,
  settings: ConfigForm<CommandCodeSettings>,
  selectAccount?: (ref: string) => Promise<boolean>,
  readers?: PageReaders,
  openPage?: (tab?: PageTab) => void,
  canOpenPage: () => boolean = () => false,
  readModels?: () => Promise<CcModelCatalog>,
  catalog?: SharedModelCatalog,
): void {
  ctx.inject(['remote.commandCodeUsage'], ready => {
    const activeConversation = createSnapshotStore<{ id: string; account?: CcSessionAccount } | undefined>(undefined, { flush: 'sync' })
    const mountedComposers = new Map<object, { id: string; account?: CcSessionAccount }>()
    const publishConversation = () => activeConversation.set([...mountedComposers.values()].at(-1))
    let sessionRemote: ClientContext['remote']['commandCodeAccounts'] | undefined
    ready.inject(['remote.commandCodeAccounts'], connected => {
      connected.effect(() => {
        const remote = connected.remote.commandCodeAccounts
        sessionRemote = remote
        return () => { if (sessionRemote === remote) sessionRemote = undefined }
      })
    })

    function ConversationUsage({ sessionId, ...props }: UsagePillProps & { sessionId: string }) {
      const seat = useRef({})
      const version = useRef(0)
      const [snapshot, setSnapshot] = useState<{ id: string; account?: CcSessionAccount }>()
      const account = snapshot?.id === sessionId ? snapshot?.account : undefined
      useLayoutEffect(() => {
        const token = seat.current
        mountedComposers.set(token, { id: sessionId })
        publishConversation()
        return () => {
          mountedComposers.delete(token)
          publishConversation()
        }
      }, [sessionId])
      useLayoutEffect(() => {
        mountedComposers.set(seat.current, { id: sessionId, account })
        if ([...mountedComposers.keys()].at(-1) === seat.current) publishConversation()
      }, [sessionId, account])
      useEffect(() => {
        let disposed = false
        let pending = false
        const refresh = async () => {
          const remote = sessionRemote
          if (pending || document.visibilityState === 'hidden' || !remote?.readSession) return
          pending = true
          const requestVersion = version.current
          try {
            const result = await remote.readSession(sessionId)
            if (result.ok && !disposed && version.current === requestVersion) {
              setSnapshot(previous => previous?.id === sessionId && previous.account?.ref === result.value.ref
                && JSON.stringify(previous.account?.notice) === JSON.stringify(result.value.notice)
                ? previous : { id: sessionId, account: result.value })
            }
          } catch { /* A later poll can rebind a reconnected host. */ }
          finally { pending = false }
        }
        void refresh()
        const timer = setInterval(() => { void refresh() }, 2500)
        const visible = () => { void refresh() }
        document.addEventListener('visibilitychange', visible)
        const unsubscribe = settings.subscribe(visible)
        return () => {
          disposed = true
          version.current++
          clearInterval(timer)
          unsubscribe()
          document.removeEventListener('visibilitychange', visible)
        }
      }, [sessionId])
      const select = async (ref: string): Promise<boolean> => {
        const config = settings.getSnapshot()
        if (!config.writable || !accountsOf(config.value ?? {}).some(account => account.apiKeyEnv === ref)) return false
        const remote = sessionRemote
        if (!remote?.selectSession) return props.selectAccount?.(ref) ?? false
        const requestVersion = ++version.current
        try {
          const result = await remote.selectSession(sessionId, ref)
          if (!result.ok || requestVersion !== version.current) return false
          version.current++
          setSnapshot({ id: sessionId, account: result.value })
          return true
        } catch { return false }
      }
      return createElement(UsagePill, { ...props, sessionId, sessionAccount: account, selectAccount: select })
    }
    const credentialChanges = createSnapshotStore(0)
    ready.effect(() => ready.remote.$on('credentials/reference-updated', ref => {
      if (accountsOf(settings.getSnapshot().value ?? {}).some(account => account.apiKeyEnv === ref)) {
        credentialChanges.set(credentialChanges.getSnapshot() + 1)
      }
    }))
    const fallbackUsage = async (): Promise<CcUsage> => {
      const result = await (ready as ClientContext).remote.commandCodeUsage.read()
      if (!result.ok) throw result.error
      return result.value
    }
    const fallbackAccountUsage = async (ref: string): Promise<CcUsage> => {
      const result = await (ready as ClientContext).remote.commandCodeUsage.readAccount(ref)
      if (!result.ok) throw result.error
      return result.value
    }
    const fallbackCalibrate = async (input: UsageCalibrationInput): Promise<CcUsage> => {
      const result = await (ready as ClientContext).remote.commandCodeUsage.calibrate(input)
      if (!result.ok) throw result.error
      return result.value
    }
    const readAccountUsage = readers?.readAccountUsage ?? fallbackAccountUsage
    const calibrateUsage = readers?.calibrateUsage ?? fallbackCalibrate
    const unavailableAnalytics = async (): Promise<AnalyticsReport> => {
      throw Object.assign(new Error('Command Code analytics is unavailable in this session'), {
        code: 'commandcode/analytics-unavailable', details: { reason: 'unavailable', retryable: false },
      })
    }
    const unavailableExport = async (): Promise<AnalyticsExport> => {
      throw new Error('Command Code export is unavailable in this session')
    }
    const translate = ready.locale.bind(NS)
    const usageProps = (): Omit<UsagePillProps, 'directory'> => ({
      settings,
      credentialChanges,
      selectAccount: async ref => {
        const snapshot = settings.getSnapshot()
        if (!snapshot.writable || !accountsOf(snapshot.value ?? {}).some(account => account.apiKeyEnv === ref)) return false
        return selectAccount ? selectAccount(ref).catch(() => false) : false
      },
      readUsage: readers?.readUsage ?? fallbackUsage,
      readAccountUsage,
      calibrateUsage,
      ...(readModels ? { readModels } : {}),
      ...(catalog ? { catalog } : {}),
      readAnalytics: readers?.readAnalytics ?? unavailableAnalytics,
      exportAnalytics: readers?.exportAnalytics ?? unavailableExport,
      ...(openPage ? {
        openUsagePage: (): boolean => {
          if (!canOpenPage()) return false
          openPage('usage')
          return true
        },
      } : {}),
      getLocale: () => ready.locale.getLocale().active,
      t: (key: string, params?: Record<string, unknown>) => translate(key as CommandCodeKey, params),
    })
    ready.slots.inject('sidebar.footer.action', () => ready.slots.register({
      name: 'sidebar.footer.action', id: 'commandcode-sidebar-quota', order: 1000,
      inject: () => ({ ...usageProps(), readAccountUsage, activeConversation }),
    }, SidebarQuota))
    ready.inject(['modelDirectories'], scope => {
      scope.slots.inject('conversation.input.right', () => scope.slots.register({
        name: 'conversation.input.right', id: 'commandcode-usage', order: 1000,
        inject: sessionId => ({ ...usageProps(), sessionId: String(sessionId), directory: scope.modelDirectories.directoryFor(sessionId as SessionId).store }),
      }, ConversationUsage))
    })
  })
}
