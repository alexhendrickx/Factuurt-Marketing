import { describe, expect, it } from 'vitest'
import { bas } from '@/content/bas'
import { basSvg, basWidth } from '../bas'
import { BAS_MOMENTS } from '../figure'

describe('basSvg', () => {
  it('draws the figure at the requested height with the 250 x 320 ratio', () => {
    const svg = basSvg('plain', 120)
    expect(svg).toContain('height="120"')
    expect(svg).toContain(`width="${basWidth(120)}"`)
    expect(basWidth(120)).toBe(94)
  })

  it('labels the figure from the content file', () => {
    expect(basSvg('plain', 72)).toContain(`aria-label="${bas.label}"`)
  })

  it('holds his phone or the sheet only in that pose, and carries a rotating arm group', () => {
    expect(basSvg('plain', 72)).not.toMatch(/width="34"|width="52"/)
    expect(basSvg('phone', 72)).toContain('width="34" height="58"')
    expect(basSvg('paper', 72)).toContain('width="52" height="64"')
    expect(basSvg('plain', 72)).toContain('class="amb-bas-arm"')
  })

  it('keeps colours out of the markup: only token classes', () => {
    for (const hold of ['plain', 'phone', 'paper'] as const) {
      expect(basSvg(hold, 72)).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgba?\(|fill="|stroke="/)
    }
  })
})

describe('BAS_MOMENTS', () => {
  it('plays only the marge and demo moments (D-022)', () => {
    expect(BAS_MOMENTS).toEqual(['marge', 'demo'])
  })
})
