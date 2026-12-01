// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import {
  SETTINGS_NAV_MARKER,
  isOwnSettingsNavRow,
  settingsNavIconCss,
  settingsNavMaskUrl,
  startSettingsNavStandIn,
} from '../src/client/settings-nav-icon.tsx'

describe('settings-nav-icon stand-in', () => {
  it('matches only exact non-empty section labels', () => {
    expect(isOwnSettingsNavRow(' Command Code ', 'Command Code')).toBe(true)
    expect(isOwnSettingsNavRow('Command Code', '')).toBe(false)
    expect(isOwnSettingsNavRow('General', 'Command Code')).toBe(false)
  })

  it('marks the settings dialog nav button and cleans up on dispose', () => {
    const dialog = document.createElement('div')
    dialog.setAttribute('role', 'dialog')
    const nav = document.createElement('nav')
    const ownBtn = document.createElement('button')
    ownBtn.textContent = 'Command Code'
    const otherBtn = document.createElement('button')
    otherBtn.textContent = 'General'
    nav.append(ownBtn, otherBtn)
    dialog.append(nav)
    document.body.append(dialog)

    const dispose = startSettingsNavStandIn(() => 'Command Code')
    expect(ownBtn.hasAttribute(SETTINGS_NAV_MARKER)).toBe(true)
    expect(otherBtn.hasAttribute(SETTINGS_NAV_MARKER)).toBe(false)
    expect(document.head.querySelector('style[data-plugin="dsh-commandcode"]')).not.toBeNull()
    expect(settingsNavIconCss(settingsNavMaskUrl())).toContain(SETTINGS_NAV_MARKER)

    dispose()
    expect(ownBtn.hasAttribute(SETTINGS_NAV_MARKER)).toBe(false)
    expect(document.head.querySelector('style[data-plugin="dsh-commandcode"]')).toBeNull()
    dialog.remove()
  })
})
