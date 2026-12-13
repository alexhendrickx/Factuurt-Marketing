import { describe, expect, it } from 'vitest'
import { hero } from '@/content/hero'

describe('hero content', () => {
  it('has a headline, lead and note', () => {
    for (const t of [hero.eyebrow, hero.title, hero.lead, hero.note, hero.stageLabel]) {
      expect(t.trim().length).toBeGreaterThan(0)
    }
  })
  it('primary button goes to the demo form, secondary to the how-it-works section', () => {
    expect(hero.ctaPrimary).toEqual({ label: 'Vraag een demo aan', href: '#demo' })
    expect(hero.ctaSecondary).toEqual({ label: 'Bekijk hoe het werkt', href: '#hoe' })
  })
  it('the stage label carries the margin of the example werf', () => {
    expect(hero.stageLabel).toContain('1.360')
    expect(hero.stageLabel).toContain('28,0 procent')
  })
})
