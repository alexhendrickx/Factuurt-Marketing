// Copies the app screens listed in CLIPS from growth `public/clips/` to `public/screenshots/`.
// Read-only on growth. Run: npm run screenshots:clips (GROWTH_DIR overrides ../growth).
import { copyFileSync, existsSync, readFileSync } from 'fs'
import { resolve } from 'path'
import { fileURLToPath } from 'url'
import { CLIPS, validateClips } from './screenshot-manifest.ts'

const ROOT = resolve(fileURLToPath(import.meta.url), '..', '..')
const GROWTH = resolve(process.env.GROWTH_DIR ?? resolve(ROOT, '..', 'growth'))

/** Width and height from a PNG header (bytes 16 to 24). */
function pngSize(file: string): { width: number; height: number } {
  const b = readFileSync(file)
  if (b.toString('ascii', 1, 4) !== 'PNG') throw new Error(`Geen PNG: ${file}`)
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) }
}

validateClips()
let failed = 0
for (const c of CLIPS) {
  const from = resolve(GROWTH, 'public', 'clips', `${c.slug}.png`)
  const to = resolve(ROOT, 'public', 'screenshots', `${c.slug}.png`)
  if (!existsSync(from)) {
    console.error(`ontbreekt: ${from}`)
    failed++
    continue
  }
  const size = pngSize(from)
  if (size.width !== c.width || size.height !== c.height) {
    console.error(`${c.slug}: ${size.width}x${size.height}, manifest zegt ${c.width}x${c.height}`)
    failed++
    continue
  }
  copyFileSync(from, to)
  console.log(`ok ${c.slug} -> public/screenshots/${c.slug}.png`)
}
if (failed) process.exit(1)
