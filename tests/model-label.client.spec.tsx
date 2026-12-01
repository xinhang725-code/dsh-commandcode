// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client'
import { FREE_PROVIDER_ID, PROVIDER_ID } from '../src/contracts.ts'
import type { CommandCodeSettings } from '../src/client/controller.ts'
import { createSharedModelCatalog } from '../src/client/model-catalog-store.ts'
import { ModelLabel } from '../src/client/ModelLabel.tsx'
import { en, zh } from '../src/client/presentation.ts'

function fakeConfigForm(value: CommandCodeSettings): ConfigForm<CommandCodeSettings> {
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

describe('ModelLabel slot badge rendering', () => {
  it('shows green Free badge for :free models on dsh-commandcode-free route', () => {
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

    const settings = fakeConfigForm({ enabled: true, showModelMultiplier: true, plan: 'goat' })
    const t = (key: keyof typeof en) => zh[key]

    render(
      <ModelLabel
        provider={{ id: FREE_PROVIDER_ID, name: 'DSH Command Code Free' } as never}
        model={{ id: 'recursive/flint-v1.0:free', name: 'Flint v1.0 (Free)' } as never}
        placement="option"
        settings={settings}
        catalog={catalog}
        t={t}
        getLocale={() => 'zh-CN'}
      />,
    )

    expect(screen.getByText('免费')).toBeTruthy()
  })

  it('shows multiplier badge for priced models on dsh-commandcode route', () => {
    const catalog = createSharedModelCatalog(async () => ({ models: [], stale: false }))
    catalog.publish({
      stale: false,
      models: [{
        id: 'claude-sonnet-4-6',
        source: 'main',
        name: 'Claude Sonnet 4.6',
        price: { input: 3, output: 15, cacheRead: 0.3, cacheWrite: 3.75 },
      }],
    }, JSON.stringify(['', '', '']))

    const settings = fakeConfigForm({ enabled: true, showModelMultiplier: true, plan: 'goat' })
    const t = (key: keyof typeof en) => en[key]

    render(
      <ModelLabel
        provider={{ id: PROVIDER_ID, name: 'DSH Command Code' } as never}
        model={{ id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4.6' } as never}
        placement="option"
        settings={settings}
        catalog={catalog}
        t={t}
        getLocale={() => 'en-US'}
      />,
    )

    expect(screen.getByText(/×/)).toBeTruthy()
  })
})
