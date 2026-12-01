import { describe, expect, it } from 'vitest'
import {
  evaluateMultiplierBreakdown,
  evaluatePriceMultiplier,
  nextCatalogMultiplierTransitionMs,
  parsePricingMultipliers,
  readModelCost,
  validReleaseDate,
} from '../src/pricing.ts'
import { DEEPSEEK_PEAK_MULTIPLIERS } from '../src/commandcode-metadata.ts'

describe('pricing & multiplier schedules', () => {
  it('parses both flat Command Code pricing and nested gateway cost tables', () => {
    const flat = readModelCost({ input: 3, output: 15, cache_read: 0.3, cache_write: 3.75 })
    expect(flat?.cost).toEqual({ input: 3, output: 15, cacheRead: 0.3, cacheWrite: 3.75 })
    expect(flat?.free).toBe(false)
    expect(flat?.multipliers).toBeUndefined()

    const nested = readModelCost({
      text: {
        input: {
          price: 0.3,
          cache: { read: 0.03, write: 0.3 },
          overrides: [{ when: { context: { gt: 200_000 } }, price: 0.6 }],
        },
        output: {
          price: 0.8,
          overrides: [{ when: { context: { gt: 200_000 } }, price: 1.6 }],
        },
      },
      multipliers: [
        {
          when: {
            utc_days: { in: ['mon', 'tue', 'wed', 'thu', 'fri'] },
            utc_hours: { gte: '01:00', lt: '04:00' },
          },
          factor: 2,
        },
      ],
    })
    expect(nested?.cost.input).toBe(0.3)
    expect(nested?.cost.tiers).toHaveLength(1)
    expect(nested?.cost.tiers?.[0]?.inputTokensAbove).toBe(200_000)
    expect(nested?.multipliers).toHaveLength(1)
  })

  it('evaluates DeepSeek weekday UTC peak windows accurately', () => {
    const peakMon = Date.UTC(2026, 10, 30, 2, 30)
    expect(evaluatePriceMultiplier(DEEPSEEK_PEAK_MULTIPLIERS, peakMon)).toBe(2)

    const gapMon = Date.UTC(2026, 10, 30, 5, 0)
    expect(evaluatePriceMultiplier(DEEPSEEK_PEAK_MULTIPLIERS, gapMon)).toBe(1)

    const peak2Mon = Date.UTC(2026, 10, 30, 7, 15)
    expect(evaluatePriceMultiplier(DEEPSEEK_PEAK_MULTIPLIERS, peak2Mon)).toBe(2)

    const sat = Date.UTC(2026, 10, 28, 2, 30)
    expect(evaluatePriceMultiplier(DEEPSEEK_PEAK_MULTIPLIERS, sat)).toBe(1)
  })

  it('computes upcoming date changes and next catalog transition timestamps', () => {
    const rules = parsePricingMultipliers([
      {
        when: {
          utc_days: { in: ['mon', 'tue', 'wed', 'thu', 'fri'] },
          utc_hours: { gte: '01:00', lt: '04:00' },
        },
        factor: 2,
      },
      {
        when: { date: { gte: '2026-12-01' } },
        factor: 1.5,
      },
    ])
    const before = Date.UTC(2026, 10, 30, 0, 30)
    const breakdown = evaluateMultiplierBreakdown(rules, before)
    expect(breakdown.total).toBe(1)
    expect(breakdown.maxRecurringPeak).toBe(2)
    expect(breakdown.upcomingDateChange).toEqual({ date: '2026-12-01', factor: 1.5 })

    const next = nextCatalogMultiplierTransitionMs([rules], before)
    expect(next).toBe(Date.UTC(2026, 10, 30, 1, 0))
  })

  it('validates ISO release dates strictly', () => {
    expect(validReleaseDate('2026-02-28')).toBe(true)
    expect(validReleaseDate('2026-02-30')).toBe(false)
    expect(validReleaseDate('not-a-date')).toBe(false)
  })
})
