import { describe, expect, it } from 'vitest'
import { betaSchema } from '../betaSchema'

const vakman = {
  type: 'vakman',
  naam: 'Jan Peeters',
  bedrijf: 'Peeters Elektro',
  email: 'jan@peeters-elektro.be',
  gsm: '0470 12 34 56',
  grootte: '2–5',
  consent: true,
}

describe('betaSchema', () => {
  it('accepteert een geldige vakman', () => {
    expect(betaSchema.safeParse(vakman).success).toBe(true)
  })

  it('accepteert een geldige partner', () => {
    const r = betaSchema.safeParse({ ...vakman, type: 'partner', grootte: '11–50' })
    expect(r.success).toBe(true)
  })

  it('weigert een grootte die niet bij het type hoort', () => {
    expect(betaSchema.safeParse({ ...vakman, type: 'partner', grootte: '2–5' }).success).toBe(false)
  })

  it('weigert ontbrekende toestemming', () => {
    expect(betaSchema.safeParse({ ...vakman, consent: false }).success).toBe(false)
    const { consent: _c, ...zonder } = vakman
    expect(betaSchema.safeParse(zonder).success).toBe(false)
  })

  it('weigert een ongeldig e-mailadres', () => {
    expect(betaSchema.safeParse({ ...vakman, email: 'geen-mail' }).success).toBe(false)
  })

  it('behoudt geldige utm-waarden en dropt ongeldige', () => {
    const r = betaSchema.safeParse({
      ...vakman,
      utm_source: 'tiktok',
      utm_medium: 'Social Media!',
      utm_campaign: 'a'.repeat(101),
      utm_content: 'marge-per-werf',
    })
    expect(r.success).toBe(true)
    if (r.success) {
      expect(r.data.utm_source).toBe('tiktok')
      expect(r.data.utm_content).toBe('marge-per-werf')
      expect(r.data.utm_medium).toBeUndefined()
      expect(r.data.utm_campaign).toBeUndefined()
    }
  })
})
