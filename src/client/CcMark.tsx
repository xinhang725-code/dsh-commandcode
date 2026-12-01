/** Sidebar row icon and page brand mark for Command Code. */
import type { CSSProperties, ReactElement } from 'react'

/**
 * The Command Code `>_` terminal mark inside a rounded frame. Kept as data so
 * the React row icon, the settings-navigation CSS mask and the package icon
 * (`assets/icon.svg`, pinned by `tests/icon.client.spec.tsx`) cannot drift apart.
 */
export const CC_ROW_GEOMETRY = {
  viewBox: 24,
  strokeWidth: 2.0,
  frame: { x: 2.75, y: 4, width: 18.5, height: 16, rx: 4 },
  chevron: 'M7.25 9.25L10.75 12l-3.5 2.75',
  cursor: 'M12.75 14.75h4.25',
  cursorStrokeWidth: 2.2,
} as const

/**
 * The row mark as one standalone black SVG, for a CSS `mask-image`.
 * A mask reads alpha only, so every paint is pure black; the visible colour
 * comes from the masked element's `background-color: currentColor`.
 * @returns the self-contained SVG source (needs `xmlns` as a data URI document).
 */
export function ccRowMaskSvg(): string {
  const glyph = CC_ROW_GEOMETRY
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + glyph.viewBox + ' ' + glyph.viewBox + '" fill="none" '
    + 'stroke="#000" stroke-width="' + glyph.strokeWidth + '" stroke-linecap="round" stroke-linejoin="round">'
    + '<rect x="' + glyph.frame.x + '" y="' + glyph.frame.y + '" width="' + glyph.frame.width
    + '" height="' + glyph.frame.height + '" rx="' + glyph.frame.rx + '"/>'
    + '<path d="' + glyph.chevron + '"/>'
    + '<path d="' + glyph.cursor + '" stroke-width="' + glyph.cursorStrokeWidth + '"/>'
    + '</svg>'
}

/** Monochrome chevron-cursor mark inside the colored page logo. */
export function CcMark(props: { size?: number; className?: string }): ReactElement {
  const size = props.size ?? 16
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={props.className}
      style={{ display: 'block' }}
    >
      <path
        d="M3.2 4.6L7.1 8l-3.9 3.4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 11.4h4.3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Colored square mark used by the page header and the About page. */
export function CcLogo(props: { size?: number; className?: string }): ReactElement {
  const size = props.size ?? 32
  const style: CSSProperties = {
    width: size,
    height: size,
    borderRadius: Math.round(size * 0.28),
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 'none',
    color: '#ffffff',
    background: 'linear-gradient(135deg, rgb(50 77 226), rgb(22 163 148))',
    boxShadow: '0 2px 8px rgba(24, 68, 160, 0.28)',
  }
  return (
    <span className={props.className} style={style} aria-hidden="true">
      <CcMark size={Math.round(size * 0.58)} />
    </span>
  )
}

/**
 * Sidebar row occupant: the host supplies the square edge and the active flag;
 * the icon inherits currentColor so the host's selected colour applies.
 * @param owner - slot owner props (the settings nav icon seat passes `size` too).
 * @returns the monochrome mark.
 */
export function CcRowIcon(owner: { size?: number; active?: boolean }): ReactElement {
  const size = owner.size ?? 16
  const glyph = CC_ROW_GEOMETRY
  return (
    <svg
      viewBox={'0 0 ' + glyph.viewBox + ' ' + glyph.viewBox}
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <rect
        x={glyph.frame.x}
        y={glyph.frame.y}
        width={glyph.frame.width}
        height={glyph.frame.height}
        rx={glyph.frame.rx}
        stroke="currentColor"
        strokeWidth={glyph.strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={glyph.chevron}
        stroke="currentColor"
        strokeWidth={glyph.strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={glyph.cursor}
        stroke="currentColor"
        strokeWidth={glyph.cursorStrokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
