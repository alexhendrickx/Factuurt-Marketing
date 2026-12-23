import { describe, expect, it } from 'vitest'
import { demoSchema } from '../demoSchema'

const lead = {
  naam: 'Jan Peeters',
  bedrijf: 'Peeters Elektro',
  email: 'jan@peeters-elektro.be',
  gsm: '0470 12 34 56',
  grootte: '2-5',
  consent: true,
}

describe('demoSchema', () => {
  it('accepteert een geldige aanvraag', () => {
    expect(demoSchema.safeParse(lead).success).toBe(true)
  })

  it('bedrijf is optioneel', () => {
    const { bedrijf: _b, ...zonder } = lead
    const r = demoSchema.safeParse(zonder)
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.bedrijf).toBe('')
  })

  it('weigert een grootte buiten de vier keuzes', () => {
    expect(demoSchema.safeParse({ ...lead, grootte: '2–5' }).success).toBe(false)
    expect(demoSchema.safeParse({ ...lead, grootte: '' }).success).toBe(false)
  })

  it('bron: gekend blijft, onbekend of geen tekst wordt anders, leeg is geen antwoord', () => {
    const parse = (bron: unknown) => {
      const r = demoSchema.safeParse({ ...lead, bron })
      return r.success ? r.data.bron : 'FOUT'
    }
    expect(parse('linkedin')).toBe('linkedin')
    expect(parse('LinkedIn')).toBe('anders')
    expect(parse('<b>x</b>')).toBe('anders')
    expect(parse(42)).toBe('anders')
    expect(parse('')).toBeUndefined()
    expect(parse(undefined)).toBeUndefined()
  })

  it('weigert ontbrekende toestemming', () => {
    expect(demoSchema.safeParse({ ...lead, consent: false }).success).toBe(false)
    const { consent: _c, ...zonder } = lead
    expect(demoSchema.safeParse(zonder).success).toBe(false)
  })

  it('weigert een ongeldig e-mailadres', () => {
    expect(demoSchema.safeParse({ ...lead, email: 'geen-mail' }).success).toBe(false)
  })

  it('behoudt geldige utm-waarden en dropt ongeldige', () => {
    const r = demoSchema.safeParse({
      ...lead,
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
