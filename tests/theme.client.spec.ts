// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import {
  CC_THEME_FALLBACKS,
  CHART_BAR_OPACITY,
  NATIVE_THEME_FALLBACKS,
  en,
  themeStyle,
  zh,
} from '../src/client/presentation.ts'

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  return [
    Number.parseInt(clean.slice(0, 2), 16),
    Number.parseInt(clean.slice(2, 4), 16),
    Number.parseInt(clean.slice(4, 6), 16),
  ]
}

function blend(fgHex: string, bgHex: string, alpha: number): [number, number, number] {
  const fg = parseHex(fgHex)
  const bg = parseHex(bgHex)
  return [
    fg[0] * alpha + bg[0] * (1 - alpha),
    fg[1] * alpha + bg[1] * (1 - alpha),
    fg[2] * alpha + bg[2] * (1 - alpha),
  ]
}

function luminance([r, g, b]: [number, number, number]): number {
  const toLinear = (v: number): number => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
}

function contrastRatio(a: [number, number, number], b: [number, number, number]): number {
  const l1 = luminance(a)
  const l2 = luminance(b)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

describe('Command Code presentation themes & i18n parity', () => {
  it('keeps en and zh dictionaries strictly identical in key set', () => {
    expect(Object.keys(zh).sort()).toEqual(Object.keys(en).sort())
    for (const [key, value] of Object.entries(en)) {
      expect(value.trim().length, `empty en.${key}`).toBeGreaterThan(0)
      expect(zh[key as keyof typeof en].trim().length, `empty zh.${key}`).toBeGreaterThan(0)
    }
  })

  it('meets WCAG 1.4.11 (>= 3:1) for control borders and chart series across Native & Classic dark/light', () => {
    for (const [name, palette] of [
      ['native.dark', NATIVE_THEME_FALLBACKS.dark],
      ['native.light', NATIVE_THEME_FALLBACKS.light],
      ['classic.dark', CC_THEME_FALLBACKS.dark],
      ['classic.light', CC_THEME_FALLBACKS.light],
    ] as const) {
      const surface = parseHex(palette.surface)
      expect(contrastRatio(parseHex(palette.borderStrong), surface), `${name} borderStrong`).toBeGreaterThanOrEqual(3)
      expect(contrastRatio(parseHex(palette.text), surface), `${name} text`).toBeGreaterThanOrEqual(4.5)
      expect(contrastRatio(parseHex(palette.muted), surface), `${name} muted`).toBeGreaterThanOrEqual(4.5)
      for (const series of ['accent', 'accent2', 'cacheRead', 'cacheWrite'] as const) {
        const composited = blend(palette[series], palette.surface, CHART_BAR_OPACITY)
        expect(contrastRatio(composited, surface), `${name} ${series}`).toBeGreaterThanOrEqual(3)
      }
    }
  })

  it('emits internal --cc-* custom properties in themeStyle()', () => {
    const vars = themeStyle(CC_THEME_FALLBACKS.dark) as Record<string, string>
    expect(vars['--cc-bg']).toBe(CC_THEME_FALLBACKS.dark.bg)
    expect(vars['--cc-accent']).toBe(CC_THEME_FALLBACKS.dark.accent)
    expect(Object.keys(vars).every(key => key.startsWith('--cc-'))).toBe(true)
  })
})
