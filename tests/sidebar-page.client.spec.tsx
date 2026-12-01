// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { CommandCodeSectionState } from '../src/client/controller.ts'
import { CcPage } from '../src/client/pages/Page.tsx'
import { buildDiagnosticsMarkdown } from '../src/client/pages/AboutPage.tsx'
import { resetPageTab } from '../src/client/pages/nav.ts'
import { en } from '../src/client/presentation.ts'

const field = (text: string, overridden = false, invalid = false) => ({ text, overridden, invalid })

function sampleState(overrides: Partial<CommandCodeSectionState> = {}): CommandCodeSectionState {
  return {
    status: 'ready',
    writable: true,
    dirty: false,
    invalid: false,
    saving: false,
    failed: false,
    enabled: true,
    sidebarEntry: true,
    sidebarEntryFailed: false,
    accounts: {
      entries: [{
        id: 'acc-1',
        name: 'Primary',
        apiKeyEnv: 'COMMAND_CODE_API_KEY',
        plan: 'goat',
        configured: true,
        usage: {
          dataSource: 'ledger',
          rolling: { status: 'ok', percent: 20, resetsAt: '2026-12-01T10:00:00Z' },
          weekly: { status: 'ok', percent: 35, resetsAt: '2026-12-07T00:00:00Z' },
          monthly: { status: 'ok', percent: 10, resetsAt: '2026-12-31T00:00:00Z' },
          freeDaily: { status: 'ok', used: 42, limit: 1000, resetsAt: '2026-12-02T00:00:00Z' },
        },
      }],
      activeRef: 'COMMAND_CODE_API_KEY',
      autoSwitch: true,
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
    proxyURL: field('http://secretuser:secretpass@127.0.0.1:7890'),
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
    models: { status: 'ready', count: 1, preview: ['Flint'], entries: [{ id: 'recursive/flint-v1.0:free', source: 'free', name: 'Flint' }] },
    modelLimits: { overridden: false, invalid: false },
    modelLimitDraft: {},
    ...overrides,
  }
}

describe('7-tab Command Code console page', () => {
  it('renders all 7 tabs, Overview Free daily bar, ZDR toggle, and switches cleanly to About', () => {
    resetPageTab()
    const state = sampleState()
    const store = createSnapshotStore(state)
    const edit = vi.fn()
    const t = (key: keyof typeof en, params?: Record<string, unknown>) => {
      let text = en[key]
      if (params) for (const [k, v] of Object.entries(params)) text = text.replaceAll(`{${k}}`, String(v))
      return text
    }

    render(
      <CcPage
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
        readers={{}}
      />,
    )

    expect(screen.getAllByRole('tab')).toHaveLength(7)
    expect(screen.getByText('42 / 1,000 req')).toBeTruthy()

    const zdrSwitch = screen.getByRole('switch', { name: 'Zero Data Retention (ZDR)' })
    fireEvent.click(zdrSwitch)
    expect(edit).toHaveBeenCalledWith('zdrEnabled', 'true')

    fireEvent.click(screen.getByRole('tab', { name: 'About' }))
    expect(screen.getByText('dsh-commandcode')).toBeTruthy()
    expect(screen.getByText('Zero Data Retention')).toBeTruthy()
  })

  it('builds credential-free diagnostics Markdown redacting proxy credentials', () => {
    const md = buildDiagnosticsMarkdown(sampleState({ zdrEnabled: field('true') }), true)
    expect(md).toContain('### dsh-commandcode diagnostics')
    expect(md).toContain('Zero Data Retention (ZDR): enabled')
    expect(md).toContain('proxy=http://<redacted>')
    expect(md).not.toContain('secretuser')
    expect(md).not.toContain('secretpass')
  })
})
