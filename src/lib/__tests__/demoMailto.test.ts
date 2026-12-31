import { describe, expect, it } from 'vitest'
import { demoMailto } from '../demoMailto'

describe('demoMailto', () => {
  it('puts the typed fields in the body and keeps & and # from breaking the link', () => {
    const href = demoMailto({ naam: 'Jan & Co #1', bedrijf: '', gsm: '0470 12 34 56', email: 'jan@example.invalid', grootte: '2-5' })
    const url = new URL(href)
    expect(url.pathname).toBe('info@ambacto.be')
    expect(url.searchParams.get('subject')).toBe('Demo-aanvraag')
    expect(url.searchParams.get('body')).toBe(
      'Naam: Jan & Co #1\r\nBedrijf: \r\nGsm: 0470 12 34 56\r\nE-mail: jan@example.invalid\r\nHoeveel mensen op de werf? 2 tot 5',
    )
  })
})
