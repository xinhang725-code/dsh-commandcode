/**
 * Adapter extension strip rendered inside Command Code's cards in DSH Settings → Models.
 *
 * Surfaces live route/key/Free status and provides a one-click jump into the
 * full Command Code settings section (since DSH's generic Models editor only
 * has curated forms for DeepSeek and pi-ai).
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client'
import { useSyncExternalStore } from 'react'
import {
  accountsOf,
  DEFAULT_BASE_URL,
  DEFAULT_CC_PLAN,
  DEFAULT_CC_THEME,
  DEFAULT_FREE_BASE_URL,
  FREE_DAILY_REQUEST_LIMIT,
  FREE_PROVIDER_ID,
  accountPlanOf,
  accountRefOf,
  type CcPlan,
} from '../contracts.ts'
import type { CommandCodeSettings } from './controller.ts'
import {
  SETTINGS_SECTION_ID,
  SIDEBAR_SETTINGS_SLOT,
  type ModelsProviderCardOwnerProps,
} from './host-slots.ts'
import { isOwnSettingsNavRow, SETTINGS_NAV_ROW_SELECTOR } from './settings-nav-icon.tsx'
import { themeStyle, useCcThemeTokens, type CommandCodeKey } from './presentation.ts'
import styles from './ModelsProviderCard.module.css'

export interface ModelsProviderCardProps extends ModelsProviderCardOwnerProps {
  readonly settings: ConfigForm<CommandCodeSettings>
  readonly t: (key: CommandCodeKey, params?: Record<string, unknown>) => string
  readonly openSettings: () => boolean
}

function isCustomUnboundFreeEndpoint(baseURL: string, freeBaseURL: string): boolean {
  try {
    const free = new URL(freeBaseURL)
    if (free.hostname.toLowerCase() === 'api.commandcode.ai') return !(free.protocol === 'https:' && free.port === '')
    return free.origin !== new URL(baseURL).origin
  } catch {
    return false
  }
}

function planLabelKey(plan: CcPlan): CommandCodeKey {
  return `ccPlan_${plan}` as CommandCodeKey
}

/**
 * Switch the Settings dialog directly to the Command Code section.
 *
 * Prefers DSH's `sidebar.settings` store seat (`actions.openSection`) and falls
 * back to clicking the plugin's own nav row inside the currently open Settings
 * dialog. Never throws if the host shell uses an unfamiliar structure.
 */
export function openCommandCodeSettingsSection(
  ctx: Pick<ClientContext, 'slots'>,
  resolveLabel: () => string,
  sectionId: string = SETTINGS_SECTION_ID,
  doc: Document | undefined = typeof document === 'undefined' ? undefined : document,
): boolean {
  try {
    const slots = ctx.slots as unknown as {
      entries?: (name: string) => ReadonlyArray<{
        store?: { create?: () => { actions?: { openSection?: (id: string) => void } } }
      }>
    }
    const entries = typeof slots?.entries === 'function' ? slots.entries(SIDEBAR_SETTINGS_SLOT) : undefined
    const openSection = entries?.[0]?.store?.create?.()?.actions?.openSection
    if (typeof openSection === 'function') {
      openSection(sectionId)
      return true
    }
  } catch {
    // Fall back to the open Settings dialog navigation row.
  }

  if (doc === undefined) return false
  try {
    const wanted = resolveLabel()
    const modal = doc.querySelector('[data-shortcut-modal="settings"]') ?? doc
    const buttons = modal.querySelectorAll<HTMLButtonElement>(SETTINGS_NAV_ROW_SELECTOR)
    for (const button of buttons) {
      if (isOwnSettingsNavRow(button.textContent, wanted)) {
        button.click()
        return true
      }
    }
    if (modal !== doc) {
      for (const button of modal.querySelectorAll<HTMLButtonElement>('button')) {
        if (isOwnSettingsNavRow(button.textContent, wanted)) {
          button.click()
          return true
        }
      }
    }
  } catch {
    // Ignore DOM lookup failures on non-standard shells.
  }
  return false
}

export function ModelsProviderCard({
  provider,
  keyConfigured,
  settings,
  t,
  openSettings,
}: ModelsProviderCardProps) {
  const snapshot = useSyncExternalStore(
    listener => settings.subscribe(listener),
    () => settings.getSnapshot(),
    () => settings.getSnapshot(),
  )
  const value = snapshot.value
  const theme = value?.appearanceTheme === 'classic' ? 'classic' : DEFAULT_CC_THEME
  const tokens = useCcThemeTokens(theme)

  const enabled = value?.enabled !== false
  const isFree = provider.provider === FREE_PROVIDER_ID
  const accounts = accountsOf(value ?? {})
  const activeRef = accountRefOf(value ?? {})
  const activeAccount = accounts.find(account => account.apiKeyEnv === activeRef) ?? accounts[0]
  const activePlan = accountPlanOf(activeAccount, value?.plan ?? DEFAULT_CC_PLAN)

  let summary: string
  if (!enabled) {
    summary = t('modelsCardDisabled')
  } else if (isFree) {
    const customFree = isCustomUnboundFreeEndpoint(
      value?.baseURL ?? DEFAULT_BASE_URL,
      value?.freeBaseURL ?? DEFAULT_FREE_BASE_URL,
    )
    summary = customFree
      ? t('modelsCardFreeCustom')
      : keyConfigured
        ? t('modelsCardFreeReady', { limit: FREE_DAILY_REQUEST_LIMIT.toLocaleString() })
        : t('modelsCardFreeMissing')
  } else {
    summary = keyConfigured
      ? t('modelsCardMainReady', { plan: t(planLabelKey(activePlan)), count: Math.max(1, accounts.length) })
      : t('modelsCardMainMissing')
  }

  return (
    <div className={styles.bar} style={themeStyle(tokens)}>
      <p className={styles.summary}>{summary}</p>
      <button
        type="button"
        className={styles.openBtn}
        onClick={() => { openSettings() }}
      >
        {t('modelsCardOpenSettings')}
      </button>
    </div>
  )
}
