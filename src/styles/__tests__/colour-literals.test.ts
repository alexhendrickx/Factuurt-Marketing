import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Guard: colours live in `src/styles/tokens.css` only (design handbook, `designsysteem/`).
 * A literal anywhere else fails this test. `ALLOWED` is a ratchet: file -> number of literals
 * that exist today. It may only shrink; never add a file or raise a number, use a token.
 */
const ROOT = join(__dirname, '..', '..', '..')
const ALLOWED: Record<string, number> = {}

const SKIP = [
  'src/styles/tokens.css',
  'src/styles/tokens.ts',
  'src/app/icon.tsx',
  'src/app/opengraph-image.tsx',
]
const SKIP_DIRS = ['src/domain/']

const LITERAL =
  /(?<![\w&#-])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![\w-])|\b(?:rgba?|hsla?)\(|(?:color|background(?:-color)?|border(?:-[a-z]+)*|fill|stroke|outline(?:-color)?)\s*[:=]\s*["']?(?:white|black)\b/g

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) return name === '__tests__' ? [] : files(full)
    return /\.(css|tsx|ts)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [full] : []
  })
}

/** Path relative to the repo root with `/` separators: a worktree under `.worktrees/` must not matter. */
const rel = (abs: string) => relative(ROOT, abs).split(sep).join('/')

function scan(): Record<string, number> {
  const found: Record<string, number> = {}
  for (const abs of files(join(ROOT, 'src'))) {
    const path = rel(abs)
    if (SKIP.includes(path) || SKIP_DIRS.some((d) => path.startsWith(d))) continue
    const text = readFileSync(abs, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
    const hits = text.match(LITERAL)
    if (hits) found[path] = hits.length
  }
  return found
}

describe('colour literals', () => {
  const found = scan()

  it('finds the source files from the repo root', () => {
    expect(files(join(ROOT, 'src')).length).toBeGreaterThan(20)
  })

  it('has no colour literal outside tokens.css beyond the ratchet', () => {
    const over = Object.entries(found)
      .filter(([path, n]) => n > (ALLOWED[path] ?? 0))
      .map(([path, n]) => `${path}: ${n} literal(s), allowed ${ALLOWED[path] ?? 0}`)
    expect(over, 'use a token from src/styles/tokens.css').toEqual([])
  })

  it('keeps the ratchet honest: an allowed count must not exceed what is still there', () => {
    const stale = Object.entries(ALLOWED)
      .filter(([path, n]) => (found[path] ?? 0) < n)
      .map(([path]) => `${path}: lower its number in ALLOWED`)
    expect(stale).toEqual([])
  })
})
