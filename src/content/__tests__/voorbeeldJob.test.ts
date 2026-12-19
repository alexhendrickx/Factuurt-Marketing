import { describe, expect, it } from 'vitest'
import { eur, procentHeel, voorbeeldJob as j } from '@/content/voorbeeldJob'

// The numbers must match the app screen growth/public/clips/werkbon-marge.png:
// € 234,50, 33% marge, materiaal € 78,00, uren (kost) € 396,00, klant betaalt € 857,29 incl. btw.
describe('voorbeeldJob', () => {
  it('margin = gefactureerd - uren x uurkost - materiaal', () => {
    expect(j.arbeid).toBe(396)
    expect(j.marge).toBe(j.gefactureerd - j.arbeid - j.materiaal)
    expect(eur(j.marge)).toBe('€ 234,50')
    expect(procentHeel(j.pct)).toBe('33')
  })

  it('matches the rest of the app screen', () => {
    expect(eur(j.materiaal)).toBe('€ 78,00')
    expect(eur(j.arbeid)).toBe('€ 396,00')
    expect(eur(j.totaalIncl)).toBe('€ 857,29')
  })

  it('formats money the Belgian way with a non-breaking space', () => {
    expect(eur(708.5)).toBe('€ 708,50')
    expect(eur(1150)).toBe('€ 1.150,00')
    expect(j.labels.arbeidDetail).toBe('4,5 u × € 88,00 uurkost')
  })
})
