import { describe, expect, it } from 'vitest'
import { eur, eurHeel, procent, voorbeeldWerf as w } from '@/content/voorbeeldWerf'

describe('voorbeeldWerf', () => {
  it('lines add up to the subtotal, 21 % btw and the total', () => {
    const som = w.lijnen.reduce((s, l) => s + l.aantal * l.eenheidsprijs, 0)
    expect(som).toBe(4850)
    expect(w.totalen.subtotaal).toBe(4850)
    expect(w.totalen.btw).toBe(1018.5)
    expect(w.totalen.totaal).toBe(w.totalen.subtotaal + w.totalen.btw)
    expect(w.totalen.totaal).toBe(5868.5)
  })

  it('formats money the Belgian way with a non-breaking space', () => {
    expect(eur(1150)).toBe('€ 1.150,00')
    expect(eur(w.totalen.totaal)).toBe('€ 5.868,50')
    expect(eurHeel(2312)).toBe('2.312')
  })

  it('werkbon hours add up and match the arbeid line', () => {
    expect(w.werkbon.tijdRijen.map((r) => r.uren)).toEqual([8, 8, 8, 7])
    expect(w.werkbon.uren).toBe(31)
    expect(w.werkbon.totaalRegel).toBe('31 u in 4 dagen')
    expect(w.marge.arbeid).toBe(31 * 38)
    expect(w.marge.arbeid).toBe(1178)
  })

  it('margin = gefactureerd - arbeid - materiaal, with its percentage', () => {
    const m = w.marge
    expect(m.gefactureerd).toBe(w.totalen.subtotaal)
    expect(m.marge).toBe(m.gefactureerd - m.arbeid - m.materiaal)
    expect(m.marge).toBe(1360)
    expect(procent(m.pct)).toBe('28,0')
    expect(m.gepland).toBe(1662)
    expect(procent(m.geplandPct)).toBe('34,3')
  })

  it('the plan gap is explained by extra hours and extra material', () => {
    const m = w.marge
    expect(m.verschil).toBe(302)
    expect(m.extraUren * m.uurkost + m.extraMateriaal).toBe(m.verschil)
    expect(m.geplandeKostenAandeel).toBe(65.73)
    expect(m.extraKostenAandeel).toBe(6.23)
  })

  it('the printed margin texts carry the same numbers', () => {
    expect(w.margeLabels.heroOnder).toBe('28,0 % van € 4.850 gefactureerd')
    expect(w.margeLabels.arbeidDetail).toBe('31 u × € 38 uurkost')
    expect(w.margeLabels.groepLabel).toBe(
      'Voorbeeld: 4.850 min 1.178 min 2.312 is 1.360 euro marge, 28,0 procent',
    )
  })
})
