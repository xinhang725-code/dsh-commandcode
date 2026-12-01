/**
 * The catalog badge a Command Code model carries in Host model pickers,
 * published through `LlmModelInfo.badge` (DSH 0.2.2+).
 */
import {
  DEFAULT_CC_PLAN,
  CC_PLANS,
  accountPlanOf,
  accountsOf,
  type CcModel,
  type CcPlan,
  type CommandCodeConfig,
} from './contracts.ts'
import { estimateModelQuota, formatQuotaMultiplier } from './quota-estimate.ts'

export type CatalogBadgeTone = 'neutral' | 'info' | 'success' | 'warning'

export interface CatalogBadge {
  text: string | { readonly en: string; readonly [locale: string]: string }
  tone: CatalogBadgeTone
}

export const FREE_BADGE_TEXT: { readonly en: string; readonly zh: string } = { en: 'Free', zh: '免费' }

/** Resolve the subscription tier of the active account, falling back to `plan` and then `'goat'`. */
export function resolveActiveCcPlan(settings?: Partial<CommandCodeConfig>): CcPlan {
  const fallback: CcPlan = settings?.plan && (CC_PLANS as readonly string[]).includes(settings.plan)
    ? settings.plan : DEFAULT_CC_PLAN
  const active = accountsOf(settings ?? {})[0]
  return accountPlanOf(active, fallback)
}

/**
 * The badge one Command Code model's catalog row carries right now:
 * - `:free` / zero-price models carry a green `Free` / `免费` badge on both routes.
 * - Priced models carry their normalized quota multiplier (`warning` during peak hours).
 */
export function resolveModelCatalogBadge(input: {
  model: CcModel
  plan: CcPlan
  nowMs?: number
}): CatalogBadge | undefined {
  const { model, plan, nowMs = Date.now() } = input
  const estimate = estimateModelQuota({ model, plan, nowMs })
  if (!estimate) return undefined
  if (estimate.kind === 'free') return { text: FREE_BADGE_TEXT, tone: 'success' }
  if ((model.source ?? 'main') !== 'main') return undefined
  const value = formatQuotaMultiplier(estimate.quotaMultiplier)
  return value ? { text: value, tone: estimate.isPeak ? 'warning' : 'neutral' } : undefined
}
