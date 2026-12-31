import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// A visitor never reads a note to ourselves ("[Definitieve versie in te vullen door de aanbieder.]"
// stood on the live terms page). Checks every string in src/content, not the code comments.
const dir = join(__dirname, '..')
const files = readdirSync(dir).filter((f) => f.endsWith('.ts'))
const notes = [/\[[^\]]+\]/, /in te vullen/i, /aan te vullen/i, /nog te bepalen/i, /lorem ipsum/i, /\b(TODO|TBD|XXX)\b/]

/** Every string value reachable from a module's exports. */
function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings)
  return []
}

describe('no note to ourselves in the visible copy', () => {
  it.each(files)('%s', async (f) => {
    const found = strings({ ...(await import(join(dir, f))) }).filter((s) => notes.some((re) => re.test(s)))
    expect(found).toEqual([])
  })

  it('reads the files', () => {
    expect(files).toContain('legal.ts')
    expect(readFileSync(join(dir, 'legal.ts'), 'utf8')).toContain('voorwaarden')
  })
})
