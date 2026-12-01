import { describe, expect, it } from 'vitest'
import type { CcModel, CcUsage } from '../src/contracts.ts'
import {
  CC_PLAN_SPECS,
  effectiveModelPrice,
  effectiveUsageRemainingRatio,
  estimateModelQuota,
  formatQuotaMultiplier,
} from '../src/quota-estimate.ts'
import { DEEPSEEK_PEAK_MULTIPLIERS } from '../src/commandcode-metadata.ts'

const paidModel: CcModel = {
  id: 'deepseek/deepseek-v4.1',
  source: 'main',
  name: 'DeepSeek V4.1',
  price: { input: 0.3, output: 0.8, cacheRead: 0.03, cacheWrite: 0.3 },
  moatPrice: { input: 0.2, output: 0.5, cacheRead: 0.02, cacheWrite: 0.2 },
  pricingMultipliers: DEEPSEEK_PEAK_MULTIPLIERS,
}

const freeModel: CcModel = {
  id: 'recursive/flint-v1.0:free',
  source: 'free',
  name: 'Flint v1.0 (Free)',
  price: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
  freeDailyLimit: 1000,
}

const sampleUsage: CcUsage = {
  dataSource: 'ledger',
  rolling: { status: 'ok', percent: 25, resetsAt: '2026-11-30T10:00:00Z' },
  weekly: { status: 'ok', percent: 40, resetsAt: '2026-12-06T00:00:00Z' },
  monthly: { status: 'ok', percent: 20, resetsAt: '2026-12-30T00:00:00Z' },
  freeDaily: { status: 'ok', used: 120, limit: 1000, resetsAt: '2026-12-01T00:00:00Z' },
}

describe('Command Code quota estimation', () => {
  it('handles :free models with remaining daily request budget', () => {
    const estimate = estimateModelQuota({ model: freeModel, plan: 'goat', usage: sampleUsage })
    expect(estimate).toEqual({
      kind: 'free',
      dailyLimit: 1000,
      remainingToday: 880,
      limited: false,
    })

    const exhausted = estimateModelQuota({
      model: freeModel,
      plan: 'goat',
      usage: { ...sampleUsage, freeDaily: { status: 'rate-limited', used: 1000, limit: 1000, resetsAt: '2026-12-01T00:00:00Z' } },
    })
    expect(exhausted).toEqual({
      kind: 'free',
      dailyLimit: 1000,
      remainingToday: 0,
      limited: true,
    })
  })

  it('uses MOAT wholesale prices when MOAT plan is active', () => {
    expect(effectiveModelPrice(paidModel, 'goat')?.input).toBe(0.3)
    expect(effectiveModelPrice(paidModel, 'moat')?.input).toBe(0.2)
    const goatEst = estimateModelQuota({ model: paidModel, plan: 'goat', nowMs: Date.UTC(2026, 10, 28, 12, 0) })
    const moatEst = estimateModelQuota({ model: paidModel, plan: 'moat', nowMs: Date.UTC(2026, 10, 28, 12, 0) })
    expect(goatEst?.kind).toBe('paid')
    expect(moatEst?.kind).toBe('paid')
    if (goatEst?.kind === 'paid' && moatEst?.kind === 'paid') {
      expect(moatEst.requestUsd).toBeLessThan(goatEst.requestUsd)
      expect(moatEst.fullRequests.monthly).toBeGreaterThan(goatEst.fullRequests.monthly)
    }
  })

  it('halves remaining calls during DeepSeek UTC peak hours', () => {
    const offPeak = estimateModelQuota({ model: paidModel, plan: 'goat', usage: sampleUsage, nowMs: Date.UTC(2026, 10, 30, 5, 0) })
    const peak = estimateModelQuota({ model: paidModel, plan: 'goat', usage: sampleUsage, nowMs: Date.UTC(2026, 10, 30, 2, 0) })
    expect(offPeak?.kind === 'paid' && peak?.kind === 'paid').toBe(true)
    if (offPeak?.kind === 'paid' && peak?.kind === 'paid') {
      expect(offPeak.isPeak).toBe(false)
      expect(peak.isPeak).toBe(true)
      expect(peak.quotaMultiplier).toBeCloseTo(offPeak.quotaMultiplier * 2, 5)
      expect(peak.remainingRequests).toBeLessThanOrEqual(Math.ceil((offPeak.remainingRequests ?? 0) / 2))
    }
  })

  it('computes effective remaining bottleneck across plans', () => {
    const goat = effectiveUsageRemainingRatio(sampleUsage, 'goat')
    expect(goat.bottleneck).toBe('rolling')
    expect(goat.ratio).toBeCloseTo(CC_PLAN_SPECS.goat.rollingShare * 0.75, 5)

    const payg = effectiveUsageRemainingRatio(sampleUsage, 'payg')
    expect(payg.bottleneck).toBe('monthly')
    expect(payg.ratio).toBeCloseTo(0.8, 5)
  })

  it('formats quota multipliers compactly', () => {
    expect(formatQuotaMultiplier(0.005)).toBe('<0.01×')
    expect(formatQuotaMultiplier(1.25)).toBe('1.25×')
    expect(formatQuotaMultiplier(14.34)).toBe('14.3×')
    expect(formatQuotaMultiplier(120.6)).toBe('121×')
  })
})
