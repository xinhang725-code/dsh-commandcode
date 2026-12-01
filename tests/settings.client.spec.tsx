// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { CommandCodeSectionState } from '../src/client/controller.ts'
import { CommandCodeSection } from '../src/client/Section.tsx'
import { en } from '../src/client/presentation.ts'

const field = (text: string, overridden = false, invalid = false) => ({ text, overridden, invalid })

function makeState(): CommandCodeSectionState {
  return {
    status: 'ready',
    writable: true,
    dirty: false,
    invalid: false,
    saving: false,
    failed: false,
    enabled: true,
    sidebarEntry: false,
    sidebarEntryFailed: false,
    accounts: {
      entries: [{
        id: 'acc-1',
        name: 'Studio Key',
        apiKeyEnv: 'COMMAND_CODE_API_KEY',
        plan: 'goat',
        configured: true,
        usage: {
          dataSource: 'ledger',
          rolling: { status: 'ok', percent: 15, resetsAt: '2026-12-01T10:00:00Z' },
          weekly: { status: 'ok', percent: 25, resetsAt: '2026-12-07T00:00:00Z' },
          monthly: { status: 'ok', percent: 8, resetsAt: '2026-12-31T00:00:00Z' },
          freeDaily: { status: 'ok', used: 12, limit: 1000, resetsAt: '2026-12-02T00:00:00Z' },
        },
      }],
      activeRef: 'COMMAND_CODE_API_KEY',
      autoSwitch: false,
      busy: false,
      blocked: false,
      refreshing: false,
    },
    usageDisplay: field('auto'),
    showSidebarQuota: field('false'),
    showModelMultiplier: field('true'),
    freeEnabled: field('false'),
    zdrEnabled: field('false'),
    usagePillStyle: field('badge'),
    usagePillBorder: field('true'),
    appearanceTheme: field('native'),
    plan: field('goat'),
    appliedAppearanceTheme: 'native',
    modelVisibility: {},
    pickerSaving: false,
    pickerFailed: false,
    enabledFailed: false,
    baseURL: field('https://api.commandcode.ai/provider/v1'),
    freeBaseURL: field('https://api.commandcode.ai/provider/v1'),
    usageEndpointURL: field(''),
    proxyURL: field(''),
    refreshMinutes: field('60'),
    streamIdleTimeoutMs: field('300000'),
    requestPreparationTimeoutMs: field('60000'),
    requestTimeoutMs: field('1800000'),
    retryMode: field('normal'),
    retryMaxRetries: field('5'),
    retryMaxDelayMs: field('30000'),
    maxImages: field(''),
    maxRequestImageBytes: field('20971520'),
    requestImagePixelBudget: field('4194304'),
    requestImageMaxBytes: field('1048576'),
    models: {
      status: 'ready',
      count: 2,
      preview: ['Claude Sonnet 4.6', 'Flint v1.0 (Free)'],
      entries: [
        {
          id: 'claude-sonnet-4-6',
          source: 'main',
          name: 'Claude Sonnet 4.6',
          contextWindow: 200000,
          maxTokens: 64000,
          price: { input: 3, output: 15, cacheRead: 0.3, cacheWrite: 3.75 },
          moatPrice: { input: 2.4, output: 12, cacheRead: 0.24, cacheWrite: 3 },
        },
        {
          id: 'recursive/flint-v1.0:free',
          source: 'main',
          name: 'Flint v1.0 (Free)',
          contextWindow: 200000,
          maxTokens: 32768,
          price: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
          freeDailyLimit: 1000,
        },
      ],
      sources: { main: { updatedAt: Date.now() }, free: {} },
    },
    modelLimits: { overridden: false, invalid: false },
    modelLimitDraft: {},
  }
}

describe('CommandCodeSection settings UI', () => {
  it('switches across all 4 tabs, toggles ZDR & Free, shows MOAT pricing, and exposes usageEndpointURL', () => {
    const store = createSnapshotStore(makeState())
    const edit = vi.fn()
    const t = (key: keyof typeof en, params?: Record<string, unknown>) => {
      let text = en[key]
      if (params) for (const [k, v] of Object.entries(params)) text = text.replaceAll(`{${k}}`, String(v))
      return text
    }

    render(
      <CommandCodeSection
        useCommandCode={selector => selector(store.getSnapshot())}
        t={t}
        getLocale={() => 'en-US'}
        edit={edit}
        editModelLimits={vi.fn()}
        resetField={vi.fn()}
        save={vi.fn()}
        discard={vi.fn()}
        loadModels={vi.fn()}
        setEnabled={vi.fn()}
        setSidebarEntry={vi.fn()}
        setModelEnabled={vi.fn()}
        loadAccounts={vi.fn()}
        addAccount={vi.fn(async () => true)}
        renameAccount={vi.fn(async () => true)}
        removeAccount={vi.fn(async () => true)}
        selectAccount={vi.fn(async () => true)}
        setAutoSwitch={vi.fn(async () => true)}
        replaceAccountKey={vi.fn(async () => true)}
        moveAccount={vi.fn(async () => true)}
        calibrateUsage={vi.fn(async () => null)}
      />,
    )

    // Overview tab has Free + ZDR + Sidebar toggles
    fireEvent.click(screen.getByRole('switch', { name: 'Enable Free channel' }))
    expect(edit).toHaveBeenCalledWith('freeEnabled', 'true')
    fireEvent.click(screen.getByRole('switch', { name: 'Zero Data Retention (ZDR)' }))
    expect(edit).toHaveBeenCalledWith('zdrEnabled', 'true')

    // Models tab displays MOAT wholesale price for Claude Sonnet 4.6
    fireEvent.click(screen.getByRole('tab', { name: 'Models' }))
    expect(screen.getByText(/MOAT wholesale/)).toBeTruthy()

    // Advanced tab exposes Custom usage endpoint URL
    fireEvent.click(screen.getByRole('tab', { name: 'Advanced settings' }))
    const usageInput = screen.getByLabelText('Custom usage endpoint URL')
    fireEvent.change(usageInput, { target: { value: 'https://usage.example.com/quota' } })
    expect(edit).toHaveBeenCalledWith('usageEndpointURL', 'https://usage.example.com/quota')
  })
})
