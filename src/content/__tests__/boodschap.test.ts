import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { boodschap } from '@/content/boodschap'
import { hero } from '@/content/hero'
import { hoe } from '@/content/hoe'
import { marge } from '@/content/marge'
import { ploeg } from '@/content/ploeg'
import { eur, voorbeeldJob } from '@/content/voorbeeldJob'
import { CLIPS } from '../../../scripts/screenshot-manifest'

describe('selling message (D-023: one file to swap)', () => {
  it('feeds the hero, so a swap in boodschap.ts reaches every width', () => {
    expect(hero.eyebrow).toBe(boodschap.eyebrow)
    expect(hero.title).toBe(boodschap.titel)
    expect(hero.note).toBe(boodschap.noot)
  })

  it('names a BLUEPRINT row or decision above every fact, role and start step', () => {
    const src = readFileSync(join(__dirname, '..', 'boodschap.ts'), 'utf8')
    const lines = src.slice(src.indexOf('export const boodschap')).split('\n')
    for (const t of [...boodschap.feiten.map((f) => f.titel), ...boodschap.rollen.map((r) => r.wat), ...boodschap.start.stappen.map((s) => s.titel)]) {
      let i = lines.findIndex((l) => l.includes(t))
      expect(i, t).toBeGreaterThan(0)
      // The line right above the item (or above its opening brace) is its source comment.
      do i--
      while (lines[i].trim() === '{')
      expect(lines[i], `no source comment above "${t}"`).toMatch(/^\s*\/\/ .*(C\d{2}|D-\d{3}|Company fact)/)
    }
  })

  it('never makes an absolute claim about what employees see (C42: the baas can switch amounts on)', () => {
    const all = JSON.stringify(boodschap)
    expect(all).not.toMatch(/\bnooit\b/i)
    const geld = boodschap.rollen.find((r) => /marge/i.test(r.wat))
    expect(geld?.medewerker).toMatch(/als jij/i)
  })

  it('says the same on the phone page: amounts for the ploeg only when the baas switches them on (D-024)', () => {
    const lines = [marge.onder, ...ploeg.punten.map((p) => p.tekst)].filter((t) => /marge|kostprijs|bedrag/i.test(t))
    expect(lines.length).toBeGreaterThanOrEqual(2)
    for (const t of lines) {
      expect(t).not.toMatch(/alleen de zaakvoerder|geen kostprijs|nooit/i)
      expect(t).toMatch(/als jij het aanzet/i)
    }
  })

  it('has four facts and three start steps', () => {
    expect(boodschap.feiten).toHaveLength(4)
    expect(boodschap.start.stappen).toHaveLength(3)
  })
})

describe('desktop steps (StappenScroll)', () => {
  it('ends on the margin screen, and every step shows a pipeline clip', () => {
    const stappen = [...hoe.stappen, hoe.margeStap]
    expect(stappen.map((s) => s.nr)).toEqual([1, 2, 3, 4])
    const slugs = CLIPS.map((c) => c.slug)
    for (const s of stappen) expect(slugs).toContain(s.shot.slug)
    expect(hoe.margeStap.shot.alt).toContain(eur(voorbeeldJob.marge))
  })
})
