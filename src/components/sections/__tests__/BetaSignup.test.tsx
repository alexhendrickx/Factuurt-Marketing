import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { BetaSignup } from '../BetaSignup'
import { beta } from '@/content/beta'

// Geen DOM-omgeving in dit project (node + geen testing-library): we renderen
// de twee toestanden van de schakelaar via `initialType` en controleren de
// afgeleide copy en aria-pressed.
describe('BetaSignup', () => {
  it('vakman: toont ploeg-label, vakman-knoptekst en aria-pressed', () => {
    const html = renderToStaticMarkup(<BetaSignup initialType="vakman" />)
    expect(html).toContain(beta.types.vakman.sizeLabel)
    expect(html).toContain(beta.types.vakman.submitLabel)
    expect(html).not.toContain(beta.types.partner.submitLabel)
    expect(html).toMatch(/aria-pressed="true"[^>]*>Ik ben vakman/)
    expect(html).toContain('id="beta"')
    expect(html).toContain('href="/privacy"')
  })

  it('boekhouder: schakelt label, opties en knoptekst', () => {
    const html = renderToStaticMarkup(<BetaSignup initialType="partner" />)
    expect(html).toContain(beta.types.partner.sizeLabel)
    expect(html).toContain(beta.types.partner.submitLabel)
    expect(html).toContain('Meer dan 200')
    expect(html).not.toContain(beta.types.vakman.submitLabel)
    expect(html).toMatch(/aria-pressed="true"[^>]*>Ik ben boekhouder/)
  })
})
