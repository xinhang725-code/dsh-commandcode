// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import type { AnalyticsQuery, AnalyticsReport } from '../src/contracts.ts'
import { AnalyticsDashboard, historyMoney, historyNumber } from '../src/client/AnalyticsDialog.tsx'
import { en } from '../src/client/presentation.ts'

const translate = (key: string, params?: Record<string, unknown>): string => {
  let text = en[key as keyof typeof en] ?? key
  if (params) {
    for (const [k, v] of Object.entries(params)) text = text.replaceAll(`{${k}}`, String(v))
  }
  return text
}

const sampleReport: AnalyticsReport = {
  accountRef: 'COMMAND_CODE_API_KEY',
  source: 'ledger:test',
  generatedAt: Date.UTC(2026, 10, 30, 12, 0),
  period: '7d',
  range: { from: Date.UTC(2026, 10, 24), to: Date.UTC(2026, 10, 30, 12, 0) },
  timeZone: 'UTC',
  totals: {
    requests: '12',
    inputTokens: '12000',
    outputTokens: '4500',
    cacheReadTokens: '40000',
    cacheWrite5mTokens: '1000',
    cacheWrite1hTokens: '0',
    cacheWriteTokens: '1000',
    tokens: '57500',
    costMicroCents: '42000000',
  },
  byModel: [
    {
      provider: 'dsh-commandcode-free',
      model: 'recursive/flint-v1.0:free',
      requests: '8',
      inputTokens: '8000',
      outputTokens: '2500',
      cacheReadTokens: '10000',
      cacheWrite5mTokens: '0',
      cacheWrite1hTokens: '0',
      cacheWriteTokens: '0',
      tokens: '20500',
      costMicroCents: '0',
    },
    {
      provider: 'dsh-commandcode',
      model: 'claude-sonnet-4-6',
      requests: '4',
      inputTokens: '4000',
      outputTokens: '2000',
      cacheReadTokens: '30000',
      cacheWrite5mTokens: '1000',
      cacheWrite1hTokens: '0',
      cacheWriteTokens: '1000',
      tokens: '37000',
      costMicroCents: '42000000',
    },
  ],
  byDay: [
    {
      day: '2026-11-30',
      requests: '12',
      inputTokens: '12000',
      outputTokens: '4500',
      cacheReadTokens: '40000',
      cacheWrite5mTokens: '1000',
      cacheWrite1hTokens: '0',
      cacheWriteTokens: '1000',
      tokens: '57500',
      costMicroCents: '42000000',
    },
  ],
}

describe('AnalyticsDashboard', () => {
  afterEach(cleanup)

  it('formats large numbers and micro-cent USD amounts cleanly', () => {
    expect(historyNumber('1250000', 'en-US', true)).toMatch(/1\.25M|1\.3M/i)
    expect(historyMoney('150000000', 'en-US')).toContain('1.50')
  })

  it('loads report, renders models and triggers CSV export', async () => {
    const readAnalytics = vi.fn(async (query: AnalyticsQuery) => ({ ...sampleReport, period: query.range }))
    const exportAnalytics = vi.fn(async () => ({ filename: 'commandcode-usage-7d.csv', csv: 'day,model\n2026-11-30,claude-sonnet-4-6\n' }))

    render(
      <AnalyticsDashboard
        variant="page"
        readAnalytics={readAnalytics}
        exportAnalytics={exportAnalytics}
        accounts={[{ id: '1', name: 'Primary', apiKeyEnv: 'COMMAND_CODE_API_KEY' }]}
        activeRef="COMMAND_CODE_API_KEY"
        t={translate}
        getLocale={() => 'en-US'}
      />,
    )

    await waitFor(() => {
      expect(screen.getAllByText(/recursive\/flint-v1\.0:free/).length).toBeGreaterThan(0)
      expect(screen.getAllByText(/claude-sonnet-4-6/).length).toBeGreaterThan(0)
    })

    fireEvent.click(screen.getByRole('button', { name: 'Export CSV' }))
    await waitFor(() => {
      expect(exportAnalytics).toHaveBeenCalled()
    })
  })
})
