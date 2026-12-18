import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// Claims rule (PR #10, #11): the page promises only what the app does today. No "gratis" and no
// AI wording until the owner settles it in BLUEPRINT.md.
const dir = join(__dirname, '..')
const files = readdirSync(dir).filter((f) => f.endsWith('.ts'))
const banned = [/\bgratis\b/i, /\bAI\b/, /\bslim(me)?\b/i, /\bintelligent/i]

describe('copy claims', () => {
  it.each(files)('%s makes no banned claim', (f) => {
    const text = readFileSync(join(dir, f), 'utf8')
    for (const re of banned) expect(text, `${f} matches ${re}`).not.toMatch(re)
  })
})
