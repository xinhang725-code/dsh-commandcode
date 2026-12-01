import { describe, expect, it } from 'vitest'
import { FREE_BADGE_TEXT, resolveActiveCcPlan, resolveModelCatalogBadge } from '../src/model-badge.ts'
import { DEEPSEEK_PEAK_MULTIPLIERS } from '../src/commandcode-metadata.ts'

describe('model catalog badges', () => {
  it('emits green Free/免费 badge for :free models on both main and free routes', () => {
    const mainFree = resolveModelCatalogBadge({
      model: { id: 'recursive/flint-v1.0:free', source: 'main', price: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } },
      plan: 'goat',
    })
    const freeRoute = resolveModelCatalogBadge({
      model: { id: 'recursive/flint-v1.0:free', source: 'free', price: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } },
      plan: 'goat',
    })
    expect(mainFree).toEqual({ text: FREE_BADGE_TEXT, tone: 'success' })
    expect(freeRoute).toEqual({ text: FREE_BADGE_TEXT, tone: 'success' })
  })

  it('switches paid multiplier badge tone to warning during peak hours', () => {
    const model = {
      id: 'deepseek/deepseek-v4.1',
      source: 'main' as const,
      price: { input: 0.3, output: 0.8, cacheRead: 0.03, cacheWrite: 0.3 },
      pricingMultipliers: DEEPSEEK_PEAK_MULTIPLIERS,
    }
    const offPeak = resolveModelCatalogBadge({ model, plan: 'goat', nowMs: Date.UTC(2026, 10, 30, 5, 0) })
    const peak = resolveModelCatalogBadge({ model, plan: 'goat', nowMs: Date.UTC(2026, 10, 30, 2, 0) })
    expect(offPeak?.tone).toBe('neutral')
    expect(peak?.tone).toBe('warning')
  })

  it('resolves active account plan before profile fallback', () => {
    expect(resolveActiveCcPlan({
      plan: 'pro',
      apiKeyEnv: 'ACC_A',
      accounts: [{ id: 'a', name: 'A', apiKeyEnv: 'ACC_A', plan: 'max-20x' }],
    })).toBe('max-20x')
    expect(resolveActiveCcPlan({ plan: 'team-pro' })).toBe('team-pro')
    expect(resolveActiveCcPlan(undefined)).toBe('goat')
  })
})
