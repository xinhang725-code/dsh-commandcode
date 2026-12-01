// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { render } from '@testing-library/react'
import { CC_ROW_GEOMETRY, CcLogo, CcMark, CcRowIcon, ccRowMaskSvg } from '../src/client/CcMark.tsx'
import { CLIENT_BUILD_INFO } from '../src/client/build-info.ts'

describe('Command Code icon & brand geometry', () => {
  it('locks assets/icon.svg geometry to CC_ROW_GEOMETRY', () => {
    const svg = readFileSync(resolve('assets/icon.svg'), 'utf8')
    expect(svg).toContain('viewBox="0 0 36 36"')
    expect(svg).toContain(`d="${CC_ROW_GEOMETRY.chevron}"`)
    expect(svg).toContain(`d="${CC_ROW_GEOMETRY.cursor}"`)
    expect(svg).toContain(`x="${CC_ROW_GEOMETRY.frame.x}"`)
    expect(svg).toContain(`y="${CC_ROW_GEOMETRY.frame.y}"`)
  })

  it('produces a valid pure-black mask SVG and renders React marks', () => {
    const mask = ccRowMaskSvg()
    expect(mask).toContain('xmlns="http://www.w3.org/2000/svg"')
    expect(mask).toContain('stroke="#000"')
    expect(mask).toContain(CC_ROW_GEOMETRY.chevron)

    const { container: c1 } = render(<CcRowIcon size={18} active />)
    expect(c1.querySelector('svg')?.getAttribute('width')).toBe('18')

    const { container: c2 } = render(<CcLogo size={32} />)
    expect(c2.querySelector('svg')).not.toBeNull()

    const { container: c3 } = render(<CcMark size={16} />)
    expect(c3.querySelector('svg')).not.toBeNull()
  })

  it('keeps CLIENT_BUILD_INFO synchronized with package.json', () => {
    const pkg = JSON.parse(readFileSync(resolve('package.json'), 'utf8'))
    expect(CLIENT_BUILD_INFO.packageName).toBe(pkg.name)
    expect(CLIENT_BUILD_INFO.version).toBe(pkg.version)
    expect(pkg.icon).toBe('assets/icon.svg')
  })
})
