/**
 * The Command Code glyph in the settings dialog's navigation.
 *
 * Prefers the DSH 0.2.2+ `settings.section.icon` slot seat and falls back to
 * a clean CSS-masked DOM stand-in on older shells until the seat is declared.
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import { CcRowIcon, ccRowMaskSvg } from './CcMark.tsx'
import { SETTINGS_SECTION_ICON_SLOT, SETTINGS_SECTION_ID } from './host-slots.ts'

/** Marks the one settings-navigation row this plugin owns. */
export const SETTINGS_NAV_MARKER = 'data-commandcode-nav-icon'

/** The settings dialog's section rows rendered inside the settings panel `<nav>`. */
export const SETTINGS_NAV_ROW_SELECTOR = '[role="dialog"] nav button'

/**
 * Whether one nav row is this plugin's own row.
 * An empty label matches nothing so an unresolved locale never claims rows.
 */
export function isOwnSettingsNavRow(rowText: string | null | undefined, wantedLabel: string): boolean {
  const wanted = String(wantedLabel ?? '').trim()
  if (wanted.length === 0) return false
  return String(rowText ?? '').trim() === wanted
}

/** The glyph as a CSS `mask-image` URL (pure black alpha mask). */
export function settingsNavMaskUrl(svg: string = ccRowMaskSvg()): string {
  return 'data:image/svg+xml,' + encodeURIComponent(svg)
}

/** Stylesheet for the marked row: hide the shell's default glyph and draw ours. */
export function settingsNavIconCss(maskUrl: string): string {
  const hide = '[' + SETTINGS_NAV_MARKER + '] > svg, [' + SETTINGS_NAV_MARKER + '] [class*="navIcon"] { display: none; }'
  const before = [
    '[' + SETTINGS_NAV_MARKER + ']::before {',
    '  content: \'\';',
    '  flex: none;',
    '  width: 16px;',
    '  height: 16px;',
    '  background-color: currentColor;',
    '  -webkit-mask-image: url("' + maskUrl + '");',
    '  mask-image: url("' + maskUrl + '");',
    '  -webkit-mask-repeat: no-repeat;',
    '  mask-repeat: no-repeat;',
    '  -webkit-mask-position: center;',
    '  mask-position: center;',
    '  -webkit-mask-size: 16px 16px;',
    '  mask-size: 16px 16px;',
    '}',
  ].join('\n')
  return hide + '\n' + before
}

/**
 * Claim the settings nav row on hosts that never declare the icon seat.
 * Returns a cleanup that removes the marker, stylesheet and observer.
 */
export function startSettingsNavStandIn(resolveLabel: () => string): () => void {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined' || document.body === null) return () => {}
  const doc = document
  const style = doc.createElement('style')
  style.dataset.plugin = 'dsh-commandcode'
  style.dataset.pluginCss = 'dsh-commandcode/settings-nav-icon'
  style.textContent = settingsNavIconCss(settingsNavMaskUrl())
  doc.head.appendChild(style)
  let disposed = false
  let scheduled = false
  const navObservers = new Map<Element, MutationObserver>()
  const syncNavObservers = (): void => {
    const activeNavs = new Set(doc.querySelectorAll('[role="dialog"] nav'))
    for (const [nav, navObserver] of navObservers) {
      if (!activeNavs.has(nav)) {
        navObserver.disconnect()
        navObservers.delete(nav)
      }
    }
    for (const nav of activeNavs) {
      if (navObservers.has(nav)) continue
      const navObserver = new MutationObserver(schedule)
      navObserver.observe(nav, { childList: true, subtree: true, characterData: true })
      navObservers.set(nav, navObserver)
    }
  }
  const sync = (): void => {
    scheduled = false
    if (disposed) return
    syncNavObservers()
    const wanted = resolveLabel()
    for (const row of doc.querySelectorAll<HTMLElement>(SETTINGS_NAV_ROW_SELECTOR)) {
      if (isOwnSettingsNavRow(row.textContent, wanted)) row.setAttribute(SETTINGS_NAV_MARKER, '')
      else row.removeAttribute(SETTINGS_NAV_MARKER)
    }
  }
  const schedule = (): void => {
    if (scheduled || disposed) return
    scheduled = true
    queueMicrotask(sync)
  }
  const touchesDialog = (records: readonly MutationRecord[]): boolean => {
    for (const record of records) {
      if (record.target instanceof Element && record.target.closest('[role="dialog"]')) return true
      for (const node of [...record.addedNodes, ...record.removedNodes]) {
        if (!(node instanceof Element)) continue
        if (node.matches('[role="dialog"], [role="dialog"] *') || node.querySelector('[role="dialog"]')) return true
      }
    }
    return false
  }
  sync()
  const observer = new MutationObserver(records => {
    if (touchesDialog(records)) schedule()
  })
  observer.observe(doc.body, { childList: true, subtree: true })
  return () => {
    if (disposed) return
    disposed = true
    observer.disconnect()
    for (const navObserver of navObservers.values()) navObserver.disconnect()
    navObservers.clear()
    for (const row of doc.querySelectorAll<HTMLElement>('[' + SETTINGS_NAV_MARKER + ']')) row.removeAttribute(SETTINGS_NAV_MARKER)
    style.remove()
  }
}

/**
 * Mount the settings-navigation glyph: the host icon seat when it exists, the
 * DOM stand-in until then (and never after the seat appears).
 */
export function installSettingsNavIcon(ctx: ClientContext, resolveLabel: () => string): void {
  let stopStandIn: (() => void) | undefined
  let hostPaints = false
  ctx.effect(() => ctx.slots.inject(SETTINGS_SECTION_ICON_SLOT, () => {
    hostPaints = true
    stopStandIn?.()
    stopStandIn = undefined
    const dispose = ctx.slots.register({
      name: SETTINGS_SECTION_ICON_SLOT,
      id: SETTINGS_SECTION_ID,
    }, (owner: { size?: number } = {}) => <CcRowIcon size={owner.size ?? 16} />)
    return typeof dispose === 'function' ? dispose : () => {}
  }), 'llm-commandcode: settings nav icon seat')
  if (!hostPaints) stopStandIn = startSettingsNavStandIn(resolveLabel)
  ctx.effect(() => () => {
    stopStandIn?.()
    stopStandIn = undefined
  }, 'llm-commandcode: settings nav icon stand-in')
}
