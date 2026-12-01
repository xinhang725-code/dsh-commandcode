/** Pure Command Code plan caps, multiplier and per-model request budget estimation. */
import {
  FREE_DAILY_REQUEST_LIMIT,
  type CcModel,
  type CcModelPrice,
  type CcPlan,
  type CcUsage,
} from './contracts.ts'
import { evaluateMultiplierBreakdown } from './pricing.ts'

/** Plan rolling-window caps expressed as fractions of the monthly allowance, plus headline pool USD. */
export interface PlanWindowSpec {
  readonly monthlyDefaultUsd: number
  readonly rollingShare: number
  readonly weeklyShare: number
  readonly monthlyShare: number
  readonly hasRollingCaps: boolean
}

export const CC_PLAN_SPECS: Readonly<Record<CcPlan, PlanWindowSpec>> = {
  go: { monthlyDefaultUsd: 10, rollingShare: 0.3, weeklyShare: 0.6, monthlyShare: 1, hasRollingCaps: true },
  goat: { monthlyDefaultUsd: 100, rollingShare: 0.2, weeklyShare: 0.5, monthlyShare: 1, hasRollingCaps: true },
  pro: { monthlyDefaultUsd: 110, rollingShare: 0.2, weeklyShare: 0.5, monthlyShare: 1, hasRollingCaps: true },
  'max-10x': { monthlyDefaultUsd: 150, rollingShare: 0.3, weeklyShare: 0.6, monthlyShare: 1, hasRollingCaps: true },
  'max-20x': { monthlyDefaultUsd: 300, rollingShare: 0.3, weeklyShare: 0.6, monthlyShare: 1, hasRollingCaps: true },
  'team-pro': { monthlyDefaultUsd: 40, rollingShare: 0.3, weeklyShare: 0.6, monthlyShare: 1, hasRollingCaps: true },
  moat: { monthlyDefaultUsd: 100, rollingShare: 1, weeklyShare: 1, monthlyShare: 1, hasRollingCaps: false },
  payg: { monthlyDefaultUsd: 100, rollingShare: 1, weeklyShare: 1, monthlyShare: 1, hasRollingCaps: false },
}

/**
 * Standard 1.0x reference quota share per typical request: 1/50,000 of the
 * active plan's monthly allowance (= 1/10,000 of a 20% 5-hour rolling window).
 */
export const STANDARD_QUOTA_SHARE = 1 / 50_000

/** Selectable workload profiles for per-model quota request estimation. */
export const QUOTA_WORKLOAD_PROFILES = ['chat', 'coding', 'agent'] as const

export type QuotaWorkloadProfile = typeof QUOTA_WORKLOAD_PROFILES[number]

/**
 * Representative per-call token profiles (input / cacheRead / output).
 * Coding matches Command Code's published agent-request baseline (~800 fresh input, ~50K cache read, ~180-450 output).
 */
export const QUOTA_WORKLOAD_TOKENS: Record<QuotaWorkloadProfile, {
  readonly input: number
  readonly cacheRead: number
  readonly output: number
}> = {
  chat: { input: 800, cacheRead: 4_000, output: 350 },
  coding: { input: 800, cacheRead: 50_000, output: 180 },
  agent: { input: 2_000, cacheRead: 120_000, output: 900 },
}

export const TYPICAL_REQUEST_TOKENS = QUOTA_WORKLOAD_TOKENS.coding

export type QuotaWindowKey = 'rolling' | 'weekly' | 'monthly'

export interface EffectiveRemainingQuota {
  readonly ratio: number
  readonly bottleneck: QuotaWindowKey
  readonly limited: boolean
}

export interface WindowRequestEstimate {
  readonly rolling: number
  readonly weekly: number
  readonly monthly: number
}

export type ModelQuotaEstimate =
  | {
    readonly kind: 'free'
    readonly dailyLimit: number
    readonly remainingToday?: number
    readonly limited: boolean
  }
  | {
    readonly kind: 'paid'
    readonly plan: CcPlan
    readonly monthlyUsd: number
    readonly requestUsd: number
    readonly fullRequests: WindowRequestEstimate
    readonly peakFactor?: number
    readonly isPeak: boolean
    readonly multiplier: number
    readonly quotaMultiplier: number
    readonly baseQuotaMultiplier: number
    readonly peakQuotaMultiplier?: number
    readonly hasContextTiers: boolean
    readonly minTierThreshold?: number
    readonly upcomingDateChange?: {
      readonly date: string
      readonly factor: number
      readonly quotaMultiplier: number
    }
    readonly bottleneck?: QuotaWindowKey
    readonly limited: boolean
    readonly remainingRequests?: number
  }

/** Format a normalized quota consumption multiplier for compact list display. */
export function formatQuotaMultiplier(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return ''
  if (value < 0.01) return '<0.01×'
  if (value < 9.995) return `${value.toFixed(2)}×`
  if (value < 99.95) return `${value.toFixed(1)}×`
  return `${Math.round(value)}×`
}

/** True when every published base and context-tier rate is zero. */
export function isFreePrice(price: CcModelPrice | undefined): boolean {
  if (price === undefined) return false
  return [price, ...price.tiers ?? []].every(rates =>
    rates.input === 0 && rates.output === 0 && rates.cacheRead === 0 && rates.cacheWrite === 0)
}

/** Return the active tariff for one model under `plan` (MOAT uses wholesale prices when available). */
export function effectiveModelPrice(model: Pick<CcModel, 'price' | 'moatPrice'>, plan: CcPlan): CcModelPrice | undefined {
  return plan === 'moat' && model.moatPrice ? model.moatPrice : model.price
}

/**
 * Compute the immediately spendable fraction of the monthly plan allowance
 * across the 5-hour, weekly and monthly windows for `plan`.
 */
export function effectiveUsageRemainingRatio(usage: CcUsage, plan: CcPlan = 'goat'): EffectiveRemainingQuota {
  const spec = CC_PLAN_SPECS[plan]
  const windows: readonly [QuotaWindowKey, number][] = spec.hasRollingCaps
    ? [['rolling', spec.rollingShare], ['weekly', spec.weeklyShare], ['monthly', spec.monthlyShare]]
    : [['monthly', spec.monthlyShare]]

  const candidates = windows.map(([key, share]) => {
    const win = usage[key]
    const limited = win.status === 'rate-limited' || win.percent >= 100
    const remaining = limited ? 0 : Math.max(0, 100 - win.percent) / 100
    return { key, ratio: share * remaining, limited }
  })

  let chosen = candidates[0]!
  for (const candidate of candidates.slice(1)) {
    if (candidate.ratio < chosen.ratio || (candidate.ratio === chosen.ratio && candidate.limited && !chosen.limited)) {
      chosen = candidate
    }
  }
  return {
    ratio: chosen.ratio,
    bottleneck: chosen.key,
    limited: chosen.limited || chosen.ratio <= 0,
  }
}

/** Dollar cost of one representative cached request at base 1x rates. */
export function estimateRequestCostUsd(
  price: CcModelPrice | undefined,
  profile: QuotaWorkloadProfile = 'coding',
): number | undefined {
  if (!price) return undefined
  const tokens = QUOTA_WORKLOAD_TOKENS[profile]
  const totalInput = tokens.input + tokens.cacheRead
  let rates: Pick<CcModelPrice, 'input' | 'output' | 'cacheRead'> = price
  if (price.tiers && price.tiers.length > 0) {
    for (const tier of price.tiers) {
      if (totalInput > tier.inputTokensAbove) rates = tier
    }
  }
  const cacheReadRate = rates.cacheRead > 0 ? rates.cacheRead : rates.input
  const usd = (
    tokens.input * rates.input
    + tokens.cacheRead * cacheReadRate
    + tokens.output * rates.output
  ) / 1_000_000
  if (!Number.isFinite(usd) || usd <= 0) return undefined
  return usd
}

function usdToRequests(budgetUsd: number, requestUsd: number, multiplier: number): number {
  if (!Number.isFinite(budgetUsd) || budgetUsd <= 0 || !Number.isFinite(multiplier) || multiplier <= 0) return 0
  return Math.floor(budgetUsd / (requestUsd * multiplier))
}

/** Resolve one model's effective monthly dollar pool under `plan`. */
export function resolvePlanMonthlyUsd(model: CcModel, plan: CcPlan): number | undefined {
  const explicit = model.planMonthlyUsage?.[plan]
  if (explicit !== undefined && Number.isFinite(explicit) && explicit > 0) return explicit
  if (plan === 'moat' || plan === 'payg') return CC_PLAN_SPECS[plan].monthlyDefaultUsd
  return CC_PLAN_SPECS[plan].monthlyDefaultUsd
}

/**
 * Compute full-capacity (5h / weekly / monthly) and optional live remaining
 * estimated request counts for one Command Code model under `plan`.
 */
export function estimateModelQuota(input: {
  model: CcModel
  plan: CcPlan
  usage?: CcUsage
  nowMs?: number
  profile?: QuotaWorkloadProfile
}): ModelQuotaEstimate | undefined {
  const { model, plan, usage, nowMs = Date.now(), profile = 'coding' } = input
  const price = effectiveModelPrice(model, plan)
  if (isFreePrice(price) || model.source === 'free' || /:free$/i.test(model.id)) {
    const dailyLimit = model.freeDailyLimit ?? usage?.freeDaily?.limit ?? FREE_DAILY_REQUEST_LIMIT
    const remainingToday = usage?.freeDaily
      ? Math.max(0, dailyLimit - usage.freeDaily.used)
      : undefined
    const limited = usage?.freeDaily
      ? usage.freeDaily.status === 'rate-limited' || usage.freeDaily.used >= dailyLimit
      : false
    return {
      kind: 'free',
      dailyLimit,
      ...(remainingToday === undefined ? {} : { remainingToday }),
      limited,
    }
  }
  const monthlyUsd = resolvePlanMonthlyUsd(model, plan)
  if (monthlyUsd === undefined || !Number.isFinite(monthlyUsd) || monthlyUsd <= 0) return undefined
  const requestUsd = estimateRequestCostUsd(price, profile)
  if (requestUsd === undefined) return undefined

  const spec = CC_PLAN_SPECS[plan]
  const breakdown = evaluateMultiplierBreakdown(model.pricingMultipliers, nowMs)
  const multiplier = breakdown.total
  const peakFactor = breakdown.maxRecurringPeak
  const baseQuotaMultiplier = (requestUsd * breakdown.dated) / (monthlyUsd * STANDARD_QUOTA_SHARE)
  const quotaMultiplier = baseQuotaMultiplier * breakdown.recurring
  const peakQuotaMultiplier = peakFactor === undefined ? undefined : baseQuotaMultiplier * peakFactor
  const tiers = price?.tiers
  const minTierThreshold = tiers && tiers.length > 0
    ? Math.min(...tiers.map(tier => tier.inputTokensAbove))
    : undefined
  const remaining = usage ? effectiveUsageRemainingRatio(usage, plan) : undefined
  const limited = remaining?.limited ?? false
  const remainingRequests = remaining
    ? (limited ? 0 : usdToRequests(monthlyUsd * remaining.ratio, requestUsd, multiplier))
    : undefined

  return {
    kind: 'paid',
    plan,
    monthlyUsd,
    requestUsd,
    fullRequests: {
      rolling: usdToRequests(monthlyUsd * spec.rollingShare, requestUsd, breakdown.dated),
      weekly: usdToRequests(monthlyUsd * spec.weeklyShare, requestUsd, breakdown.dated),
      monthly: usdToRequests(monthlyUsd * spec.monthlyShare, requestUsd, breakdown.dated),
    },
    ...(peakFactor === undefined ? {} : { peakFactor }),
    isPeak: breakdown.recurring > 1,
    multiplier,
    quotaMultiplier,
    baseQuotaMultiplier,
    ...(peakQuotaMultiplier === undefined ? {} : { peakQuotaMultiplier }),
    hasContextTiers: minTierThreshold !== undefined,
    ...(minTierThreshold === undefined ? {} : { minTierThreshold }),
    ...(breakdown.upcomingDateChange === undefined ? {} : {
      upcomingDateChange: {
        date: breakdown.upcomingDateChange.date,
        factor: breakdown.upcomingDateChange.factor,
        quotaMultiplier: baseQuotaMultiplier * breakdown.upcomingDateChange.factor,
      },
    }),
    ...(remaining === undefined ? {} : { bottleneck: remaining.bottleneck }),
    limited,
    ...(remainingRequests === undefined ? {} : { remainingRequests }),
  }
}
