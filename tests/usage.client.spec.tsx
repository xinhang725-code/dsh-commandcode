// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client'
import type { ModelDirectoryState } from '@deepseek-ai/dsh-client-ui-model-selection/client'
import { FREE_PROVIDER_ID, PROVIDER_ID, USAGE_PILL_STYLES, type CcUsage } from '../src/contracts.ts'
import type { CommandCodeSettings } from '../src/client/controller.ts'
import { createSharedModelCatalog } from '../src/client/model-catalog-store.ts'
import { UsagePill, SidebarQuota, UsageTriggerPreview } from '../src/client/UsagePill.tsx'
import { en } from '../src/client/presentation.ts'

const translate = (key: string, params?: Record<string, unknown>): string => {
  let text = en[key as keyof typeof en] ?? key
  if (params) {
    for (const [k, v] of Object.entries(params)) text = text.replaceAll(`{${k}}`, String(v))
  }
  return text
}

function fakeSettings(value: CommandCodeSettings): ConfigForm<CommandCodeSettings> {
  const store = createSnapshotStore({
    status: 'ready' as const,
    writable: true,
    revision: 1,
    value,
    base: {},
    user: value,
  })
  return {
    getSnapshot: () => store.getSnapshot(),
    subscribe: listener => store.subscribe(listener),
    set: async () => true,
    unset: async () => true,
    mutate: async () => true,
  } as unknown as ConfigForm<CommandCodeSettings>
}

const sampleUsage: CcUsage = {
  dataSource: 'ledger',
  rolling: { status: 'ok', percent: 30, resetsAt: '2026-12-01T10:00:00Z' },
  weekly: { status: 'ok', percent: 45, resetsAt: '2026-12-07T00:00:00Z' },
  monthly: { status: 'ok', percent: 15, resetsAt: '2026-12-31T00:00:00Z' },
  freeDaily: { status: 'ok', used: 120, limit: 1000, resetsAt: '2026-12-02T00:00:00Z' },
}

describe('UsagePill & SidebarQuota', () => {
  afterEach(cleanup)
  it('renders all 5 pill styles cleanly in UsageTriggerPreview', () => {
    for (const style of USAGE_PILL_STYLES) {
      const { container, unmount } = render(
        <UsageTriggerPreview style={style} border={true} rollingShort="5h" weekShort="week" monthShort="mo" />,
      )
      expect(container.querySelector(`[data-pill-style="${style}"]`)).not.toBeNull()
      unmount()
    }
  })

  it('appears in auto mode for dsh-commandcode-free, displays Free daily count, and submits Studio calibration', async () => {
    const directory = createSnapshotStore<ModelDirectoryState>({
      current: { provider: FREE_PROVIDER_ID, model: 'recursive/flint-v1.0:free' },
    } as unknown as ModelDirectoryState)

    const catalog = createSharedModelCatalog(async () => ({ models: [], stale: false }))
    catalog.publish({
      stale: false,
      models: [{
        id: 'recursive/flint-v1.0:free',
        source: 'free',
        name: 'Flint v1.0 (Free)',
        price: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
        freeDailyLimit: 1000,
      }],
    }, JSON.stringify(['', '', '']))

    const calibrateUsage = vi.fn(async () => ({
      ...sampleUsage,
      rolling: { ...sampleUsage.rolling, percent: 55 },
      freeDaily: { ...sampleUsage.freeDaily!, used: 200 },
    }))

    render(
      <UsagePill
        directory={directory}
        settings={fakeSettings({ enabled: true, usageDisplay: 'auto', plan: 'goat', apiKeyEnv: 'COMMAND_CODE_API_KEY' })}
        readUsage={async () => sampleUsage}
        calibrateUsage={calibrateUsage}
        catalog={catalog}
        t={translate}
        getLocale={() => 'en-US'}
      />,
    )

    const trigger = await screen.findByRole('button', { name: /Command Code quota/i })
    fireEvent.click(trigger)

    await waitFor(() => {
      expect(screen.getByText('Free models today (UTC)')).toBeTruthy()
      expect(screen.getByText('120 / 1,000 req')).toBeTruthy()
      expect(screen.getByText('880 free reqs left today')).toBeTruthy()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Calibrate' }))
    const rollingInput = screen.getByLabelText('5h %')
    fireEvent.change(rollingInput, { target: { value: '55' } })
    fireEvent.click(screen.getByRole('button', { name: 'Apply calibration' }))

    await waitFor(() => {
      expect(calibrateUsage).toHaveBeenCalledWith(expect.objectContaining({
        ref: 'COMMAND_CODE_API_KEY',
        rollingPercent: 55,
      }))
    })
  })

  it('renders SidebarQuota wide card with Free daily progress', async () => {
    render(
      <SidebarQuota
        wide={true}
        settings={fakeSettings({ enabled: true, showSidebarQuota: true, apiKeyEnv: 'COMMAND_CODE_API_KEY', plan: 'goat' })}
        readUsage={async () => sampleUsage}
        readAccountUsage={async () => sampleUsage}
        t={translate}
        getLocale={() => 'en-US'}
      />,
    )

    await waitFor(() => {
      expect(screen.getByText('Command Code')).toBeTruthy()
      expect(screen.getByText('120/1000')).toBeTruthy()
    })
  })

  it('hides pill in auto mode when another unrelated provider is selected', () => {
    const directory = createSnapshotStore<ModelDirectoryState>({
      current: { provider: 'some-other-provider', model: 'other-model' },
    } as unknown as ModelDirectoryState)

    const { container } = render(
      <UsagePill
        directory={directory}
        settings={fakeSettings({ enabled: true, usageDisplay: 'auto', apiKeyEnv: 'COMMAND_CODE_API_KEY' })}
        readUsage={async () => sampleUsage}
        t={translate}
      />,
    )
    expect(container.firstChild).toBeNull()
  })

  it('shows pill in auto mode for main dsh-commandcode route too', async () => {
    const directory = createSnapshotStore<ModelDirectoryState>({
      current: { provider: PROVIDER_ID, model: 'claude-sonnet-4-6' },
    } as unknown as ModelDirectoryState)

    render(
      <UsagePill
        directory={directory}
        settings={fakeSettings({ enabled: true, usageDisplay: 'auto', apiKeyEnv: 'COMMAND_CODE_API_KEY' })}
        readUsage={async () => sampleUsage}
        t={translate}
      />,
    )
    expect(await screen.findByRole('button', { name: /Command Code quota/i })).toBeTruthy()
  })
})
