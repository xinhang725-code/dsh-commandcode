/** Inline composer model-option label showing live Command Code quota multipliers and Free badges. */
import css from './ModelLabel.module.css'
import { useCallback, useEffect, useMemo, useSyncExternalStore } from 'react'
import { Tag } from '@deepseek-ai/dsh-client-ui-primitives'
import type {} from '@deepseek-ai/dsh-client-ui-model-selection/client'
import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client'
import {
  DEFAULT_CC_THEME,
  DEFAULT_SHOW_MODEL_MULTIPLIER,
  FREE_PROVIDER_ID,
  PROVIDER_ID,
} from '../contracts.ts'
import type { CommandCodeSettings } from './controller.ts'
import type { SharedModelCatalog } from './model-catalog-store.ts'
import { themeStyle, useCcThemeTokens } from './presentation.ts'
import {
  resolveActiveCcPlan,
  resolveModelMultiplierBadge,
  useScheduledTransitionClock,
  type MultiplierTranslate,
} from './quota-badge.ts'

export interface ModelLabelInjected {
  settings: ConfigForm<CommandCodeSettings>
  catalog: SharedModelCatalog
  t: MultiplierTranslate
  getLocale?: () => string
}

export type ModelLabelProps = PropsRuntime<'conversation.input.model.label'> & Partial<ModelLabelInjected>

const DEFAULT_CACHE_TTL_MS = 5 * 60_000

function endpointKeyOf(value: CommandCodeSettings | undefined): string {
  return JSON.stringify([value?.baseURL ?? '', value?.freeBaseURL ?? '', value?.proxyURL ?? ''])
}

const CATALOG_BADGE_TONES = ['neutral', 'info', 'success', 'warning'] as const

function catalogBadgeText(badge: unknown, locale: string | undefined): string | undefined {
  if (typeof badge !== 'object' || badge === null || Array.isArray(badge)) return undefined
  const { text } = badge as { text?: unknown }
  if (typeof text === 'string') return text.trim() === '' ? undefined : text
  if (typeof text !== 'object' || text === null || Array.isArray(text)) return undefined
  const table = text as Record<string, unknown>
  const language = locale?.toLowerCase()
  for (const key of [language, language?.split('-')[0], 'en']) {
    const candidate = key === undefined || key === '' ? undefined : table[key]
    if (typeof candidate === 'string' && candidate.trim() !== '') return candidate
  }
  return undefined
}

function catalogBadgeTone(badge: unknown): (typeof CATALOG_BADGE_TONES)[number] {
  const { tone } = (badge ?? {}) as { tone?: unknown }
  return typeof tone === 'string' && (CATALOG_BADGE_TONES as readonly string[]).includes(tone)
    ? tone as (typeof CATALOG_BADGE_TONES)[number]
    : 'neutral'
}

function CatalogLabel({ model, placement, locale }: {
  model: ModelLabelProps['model']
  placement: ModelLabelProps['placement']
  locale: string | undefined
}) {
  const badge = (model as { badge?: unknown }).badge
  const text = catalogBadgeText(badge, locale)
  if (text === undefined) return <>{model.name}</>
  const tag = <Tag className={css.catalogBadge} tone={catalogBadgeTone(badge)}>{text}</Tag>
  return (
    <span className={css.catalogLabel}>
      {placement === 'trigger' ? tag : null}
      <span className={css.catalogName}>{model.name}</span>
      {placement === 'trigger' ? null : tag}
    </span>
  )
}

/**
 * Render Command Code (`dsh-commandcode` and `dsh-commandcode-free`) option
 * labels with their live quota multiplier or green Free badge, while preserving
 * other providers' native `model.badge`.
 */
export function ModelLabel({ provider, model, placement, settings, catalog, t, getLocale }: ModelLabelProps) {
  const readSettings = useCallback(() => settings?.getSnapshot(), [settings])
  const subscribeSettings = useCallback(
    (listener: () => void) => settings?.subscribe(listener) ?? (() => {}),
    [settings],
  )
  const config = useSyncExternalStore(subscribeSettings, readSettings, readSettings)

  const readCatalog = useCallback(() => catalog?.store.getSnapshot() ?? null, [catalog])
  const subscribeCatalog = useCallback(
    (listener: () => void) => catalog?.store.subscribe(listener) ?? (() => {}),
    [catalog],
  )
  const entries = useSyncExternalStore(subscribeCatalog, readCatalog, readCatalog)

  const settingsValue = config?.value
  const enabled = settingsValue?.enabled !== false && (settingsValue?.showModelMultiplier ?? DEFAULT_SHOW_MODEL_MULTIPLIER)
  const own = provider.id === PROVIDER_ID || provider.id === FREE_PROVIDER_ID
  const source = provider.id === FREE_PROVIDER_ID ? 'free' : 'main'
  const activeOption = placement === 'option' && own && enabled
  const endpointKey = endpointKeyOf(settingsValue)
  const refreshMinutes = settingsValue?.refreshMinutes
  const ttlMs = typeof refreshMinutes === 'number' && Number.isFinite(refreshMinutes) && refreshMinutes > 0
    ? Math.min(refreshMinutes * 60_000, DEFAULT_CACHE_TTL_MS)
    : DEFAULT_CACHE_TTL_MS

  useEffect(() => {
    if (!catalog) return
    catalog.syncEndpoint(endpointKey)
    if (activeOption) void catalog.ensureLoaded(endpointKey, ttlMs)
  }, [catalog, activeOption, endpointKey, ttlMs])

  const entry = useMemo(
    () => (activeOption && entries
      ? entries.find(item => item.id === model.id && (item.source ?? 'main') === source)
      : undefined),
    [activeOption, entries, model.id, source],
  )
  const schedules = useMemo(
    () => (entry?.pricingMultipliers ? [entry.pricingMultipliers] : []),
    [entry?.pricingMultipliers],
  )
  const now = useScheduledTransitionClock(schedules, false)
  const tokens = useCcThemeTokens(settingsValue?.appearanceTheme ?? DEFAULT_CC_THEME)

  if (!own) return <CatalogLabel model={model} placement={placement} locale={getLocale?.()} />
  if (!activeOption) return <>{model.name}</>
  if (!entry || !t) return <CatalogLabel model={model} placement={placement} locale={getLocale?.()} />

  const plan = resolveActiveCcPlan(settingsValue)
  const badge = resolveModelMultiplierBadge({
    model: entry,
    plan,
    t,
    locale: getLocale?.(),
    nowMs: now,
  })
  if (!badge) return <>{model.name}</>

  return (
    <span className={css.optionRow} style={themeStyle(tokens)} title={badge.title}>
      <span className={css.optionName}>{model.name}</span>{' '}
      <span
        className={css.optionBadge}
        data-tone={badge.tone}
        aria-label={badge.kind === 'paid' ? badge.ariaLabel : badge.title}
      >
        {badge.text}
      </span>
    </span>
  )
}
