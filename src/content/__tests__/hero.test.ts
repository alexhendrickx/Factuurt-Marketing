import { describe, expect, it } from 'vitest'
import { hero } from '@/content/hero'
import { CLIPS } from '../../../scripts/screenshot-manifest'

describe('hero content', () => {
  it('has a headline, note and image text', () => {
    for (const t of [hero.eyebrow, hero.title, hero.note, hero.shot.alt, hero.shot.label]) {
      expect(t.trim().length).toBeGreaterThan(0)
    }
  })
  it('has one button, to the demo form (D-021)', () => {
    expect(hero.cta).toEqual({ label: 'Vraag een demo aan', href: '#demo' })
  })
  it('shows a pipeline clip and names its margin in the alt text', () => {
    expect(CLIPS.map((c) => c.slug)).toContain(hero.shot.slug)
    expect(hero.shot.alt).toContain('€ 234,50')
    expect(hero.shot.alt).toContain('33 %')
  })
})
