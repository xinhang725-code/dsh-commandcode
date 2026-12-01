import { describe, expect, it } from 'vitest'
import { UsageLedger, ledgerFilePath } from '../src/usage-ledger.ts'

describe('UsageLedger', () => {
  it('records paid and :free turns, persists atomically, and aggregates reports + CSV', async () => {
    const now = Date.UTC(2026, 10, 30, 12, 0, 0)
    const ledger = new UsageLedger(ledgerFilePath, () => now)

    await ledger.record({
      accountRef: 'COMMAND_CODE_API_KEY',
      provider: 'dsh-commandcode',
      model: 'claude-sonnet-4-6',
      plan: 'goat',
      isFree: false,
      inputTokens: 1000,
      outputTokens: 500,
      cacheReadTokens: 2000,
      cacheWriteTokens: 0,
      costUsd: 0.0111,
      atMs: now - 30_000,
    })

    await ledger.record({
      accountRef: 'COMMAND_CODE_API_KEY',
      provider: 'dsh-commandcode-free',
      model: 'recursive/flint-v1.0:free',
      plan: 'goat',
      isFree: true,
      inputTokens: 800,
      outputTokens: 400,
      cacheReadTokens: 0,
      cacheWriteTokens: 0,
      costUsd: 0,
      atMs: now - 10_000,
    })

    const reloaded = new UsageLedger(ledgerFilePath, () => now)
    const usage = await reloaded.readUsage('COMMAND_CODE_API_KEY')
    expect(usage.dataSource).toBe('ledger')
    expect(usage.freeDaily?.used).toBe(1)
    expect(usage.freeDaily?.limit).toBe(1000)

    const report = await reloaded.readAnalytics({ accountRef: 'COMMAND_CODE_API_KEY', range: '7d' })
    expect(report.totals.requests).toBe('2')
    expect(report.totals.inputTokens).toBe('1800')
    expect(report.totals.outputTokens).toBe('900')
    expect(report.byModel).toHaveLength(2)

    const exported = await reloaded.exportCsv({ accountRef: 'COMMAND_CODE_API_KEY', range: '7d' })
    expect(exported.filename).toMatch(/^commandcode-usage-7d-\d{4}-\d{2}-\d{2}\.csv$/)
    expect(exported.csv).toContain('claude-sonnet-4-6')
    expect(exported.csv).toContain('recursive/flint-v1.0:free')
  })

  it('supports manual Studio calibration and increments from calibrated baseline', async () => {
    let clock = Date.UTC(2026, 10, 30, 12, 0, 0)
    const ledger = new UsageLedger(ledgerFilePath, () => clock)

    const calibrated = await ledger.calibrate({
      ref: 'COMMAND_CODE_API_KEY',
      rollingPercent: 40,
      weeklyPercent: 25,
      monthlyPercent: 10,
      freeDailyUsed: 250,
    })
    expect(calibrated.rolling.percent).toBe(40)
    expect(calibrated.weekly.percent).toBe(25)
    expect(calibrated.monthly.percent).toBe(10)
    expect(calibrated.freeDaily?.used).toBe(250)
    expect(calibrated.calibratedAt).toBe(clock)

    clock += 1000
    await ledger.record({
      accountRef: 'COMMAND_CODE_API_KEY',
      provider: 'dsh-commandcode',
      model: 'claude-opus-4-6',
      plan: 'goat',
      isFree: false,
      inputTokens: 1000,
      outputTokens: 1000,
      cacheReadTokens: 0,
      cacheWriteTokens: 0,
      costUsd: 2,
      atMs: clock,
    })
    clock += 1000
    await ledger.record({
      accountRef: 'COMMAND_CODE_API_KEY',
      provider: 'dsh-commandcode-free',
      model: 'recursive/flint-v1.0:free',
      plan: 'goat',
      isFree: true,
      inputTokens: 100,
      outputTokens: 100,
      cacheReadTokens: 0,
      cacheWriteTokens: 0,
      costUsd: 0,
      atMs: clock,
    })

    clock += 3000
    const after = await ledger.readUsage('COMMAND_CODE_API_KEY')
    expect(after.rolling.percent).toBe(50)
    expect(after.freeDaily?.used).toBe(251)

    clock += 1000
    const reset = await ledger.calibrate({ ref: 'COMMAND_CODE_API_KEY', resetWindows: true })
    expect(reset.rolling.percent).toBe(0)
    expect(reset.freeDaily?.used).toBe(0)
  })
})
