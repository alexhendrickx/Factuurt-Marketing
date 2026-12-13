import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { tokens } from '../tokens'

const css = readFileSync(join(__dirname, '..', 'tokens.css'), 'utf8')
const cssName: Record<keyof typeof tokens, string> = {
  primary: '--primary',
  primaryHover: '--primary-hover',
  primaryDim: '--primary-dim',
  surface: '--surface',
}

describe('tokens.ts mirrors tokens.css', () => {
  for (const key of Object.keys(tokens) as (keyof typeof tokens)[]) {
    it(`${key} equals ${cssName[key]}`, () => {
      const m = css.match(new RegExp(`\\s${cssName[key]}:\\s*([^;]+);`))
      expect(m?.[1].trim()).toBe(tokens[key])
    })
  }
})
