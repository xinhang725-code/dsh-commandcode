// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client'
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import { FREE_PROVIDER_ID, PROFILE_ENTRY_ID, PROVIDER_ID } from '../src/contracts.ts'
import type { CommandCodeSettings } from '../src/client/controller.ts'
import { ModelsProviderCard, openCommandCodeSettingsSection } from '../src/client/ModelsProviderCard.tsx'
import { SETTINGS_SECTION_ID, type ModelsProviderDirectoryEntry } from '../src/client/host-slots.ts'
import { en, type CommandCodeKey } from '../src/client/presentation.ts'

function translate(key: CommandCodeKey, params?: Record<string, unknown>): string {
  let text = en[key]
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value))
    }
  }
  return text
}

function makeForm(value: CommandCodeSettings): ConfigForm<CommandCodeSettings> {
  const snapshot = { status: 'ready', writable: true, revision: 1, value, base: value, user: {} }
  return {
    getSnapshot: () => snapshot,
    subscribe: () => () => {},
  } as unknown as ConfigForm<CommandCodeSettings>
}

function makeEntry(provider: string, displayName: string): ModelsProviderDirectoryEntry {
  return {
    provider,
    displayName,
    settingsNs: PROFILE_ENTRY_ID,
    settingsPath: [],
    active: true,
    declared: false,
  }
}

describe('ModelsProviderCard (Settings -> Models slot)', () => {
  it('renders ready, missing-key, disabled, and Free channel states and opens Command Code settings', () => {
    const openSettings = vi.fn(() => true)
    const { rerender } = render(
      <ModelsProviderCard
        provider={makeEntry(PROVIDER_ID, 'Command Code')}
        configured={true}
        keyConfigured={true}
        settings={makeForm({ enabled: true, plan: 'go', accounts: [{ id: 'a1', name: 'Main', apiKeyEnv: 'COMMAND_CODE_API_KEY', plan: 'go' }] })}
        t={translate}
        openSettings={openSettings}
      />,
    )
    expect(screen.getByText(/Main route ready.*Go \(\$10\).*1 account/)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: en.modelsCardOpenSettings }))
    expect(openSettings).toHaveBeenCalledTimes(1)

    rerender(
      <ModelsProviderCard
        provider={makeEntry(PROVIDER_ID, 'Command Code')}
        configured={true}
        keyConfigured={false}
        settings={makeForm({ enabled: true })}
        t={translate}
        openSettings={openSettings}
      />,
    )
    expect(screen.getByText(en.modelsCardMainMissing)).toBeTruthy()

    rerender(
      <ModelsProviderCard
        provider={makeEntry(FREE_PROVIDER_ID, 'Command Code Free')}
        configured={true}
        keyConfigured={true}
        settings={makeForm({ enabled: true, freeEnabled: true })}
        t={translate}
        openSettings={openSettings}
      />,
    )
    expect(screen.getByText(/Free channel \(:free\).*1,000/)).toBeTruthy()

    rerender(
      <ModelsProviderCard
        provider={makeEntry(PROVIDER_ID, 'Command Code')}
        configured={true}
        keyConfigured={true}
        settings={makeForm({ enabled: false })}
        t={translate}
        openSettings={openSettings}
      />,
    )
    expect(screen.getByText(en.modelsCardDisabled)).toBeTruthy()
  })

  it('switches to Command Code settings via sidebar.settings store seat or dialog nav fallback', () => {
    const openSection = vi.fn()
    const ctxWithSeat = {
      slots: {
        entries: () => [{ store: { create: () => ({ actions: { openSection } }) } }],
      },
    } as unknown as Pick<ClientContext, 'slots'>

    expect(openCommandCodeSettingsSection(ctxWithSeat, () => 'Command Code')).toBe(true)
    expect(openSection).toHaveBeenCalledWith(SETTINGS_SECTION_ID)

    const modal = document.createElement('div')
    modal.setAttribute('role', 'dialog')
    modal.setAttribute('data-shortcut-modal', 'settings')
    const nav = document.createElement('nav')
    const button = document.createElement('button')
    button.textContent = 'Command Code'
    const onClick = vi.fn()
    button.addEventListener('click', onClick)
    nav.appendChild(button)
    modal.appendChild(nav)
    document.body.appendChild(modal)

    try {
      const ctxWithoutSeat = {
        slots: { entries: () => [] },
      } as unknown as Pick<ClientContext, 'slots'>
      expect(openCommandCodeSettingsSection(ctxWithoutSeat, () => 'Command Code', SETTINGS_SECTION_ID, document)).toBe(true)
      expect(onClick).toHaveBeenCalledTimes(1)
    } finally {
      modal.remove()
    }
  })
})
