/* global URL, process, console */
// Builds the Ambacto site design system files (project/...) from tokens.mjs, components.mjs,
// inventaris.md and sections/*.md. usage: node designsysteem/gen.mjs [outDir]  (default designsysteem/out)
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { COLORS, SPACING, RADIUS, SHADOW, SIZE, TYPE } from './tokens.mjs'
import { COMPONENTS } from './components.mjs'

const here = (p) => new URL(p, import.meta.url)
const out = process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), 'out')
const w = (p, s) => { const f = join(out, 'project', p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s) }

// ---------- tokens.json ----------
const tokens = {
  name: 'Ambacto site', version: 1,
  meta: { source: 'code', paths: { tokens: ['src/styles/tokens.css'] }, synced: '2026-12-13' },
  color: { themes: [{ id: 'light', name: 'Licht' }], tokens: COLORS },
  type: { fonts: [], families: TYPE.families, groups: TYPE.groups },
  spacing: { tokens: SPACING }, radius: { tokens: RADIUS }, shadow: { tokens: SHADOW },
  size: { note: 'Vaste maten uit tokens.css.', tokens: SIZE },
}
w('tokens.json', JSON.stringify(tokens, null, 2))

// ---------- tokens.css (first one; the page takes over on save) ----------
const val = (v) => (v.startsWith('{') ? `var(--${v.slice(1, -1)})` : v)
const lines = ['/* Ambacto site: generated from tokens.json */', ':root, [data-theme="light"] {']
for (const t of COLORS) lines.push(`  --${t.name}: ${val(t.value)};`)
for (const t of SHADOW) lines.push(`  --${t.name}: ${t.value};`)
lines.push('}', ':root {')
for (const t of [...SPACING, ...RADIUS, ...SIZE]) lines.push(`  --${t.name}: ${t.value};`)
for (const [k, v] of Object.entries(TYPE.families)) lines.push(`  --font-${k}: ${v};`)
lines.push('}')
for (const g of TYPE.groups) for (const s of g.styles) {
  lines.push(`.${s.name} { font-family: var(--font-${g.family}); font-size: ${s.fontSize}; font-weight: ${s.fontWeight};${s.lineHeight ? ` line-height: ${s.lineHeight};` : ''}${s.letterSpacing ? ` letter-spacing: ${s.letterSpacing};` : ''} }`)
}
const tokensCss = lines.join('\n') + '\n'
w('tokens.css', tokensCss)

// ---------- components ----------
const bundleCss = readFileSync(here('./bundle.css'), 'utf8')
w('components/bundle.css', bundleCss)
const fontLink = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap">'
for (const c of COMPONENTS) {
  w(`components/${c.name}/README.md`, `${c.summary}\n\n**Stand:** ${c.state} · **Bron:** \`${c.src}\`\n\n${c.body}\n\n_Voorbeeld: met de hand nagetekend uit de code, geen echt component._\n`)
  w(`components/${c.name}/preview.html`, `<!-- @dsCard group="${c.group}" height=${c.height} subtitle="${c.state}" -->\n${fontLink}\n<div class="amb-root">\n${c.html}\n</div>\n`)
}

// ---------- brand book, plan, inventory ----------
w('README.md', readFileSync(here('./sections/README.md'), 'utf8'))
w('plan.md', readFileSync(here('./sections/plan.md'), 'utf8'))
w('inventaris.md', readFileSync(here('./inventaris.md'), 'utf8'))

// ---------- cover (last) ----------
w('components/Cover/preview.html', readFileSync(here('./cover.html'), 'utf8'))

// ---------- local contact sheet ----------
const sheet = `<!doctype html><meta charset="utf-8"><title>contact</title>${fontLink}<style>${tokensCss}${bundleCss} body{background:#ddd;margin:0;padding:16px;display:grid;grid-template-columns:repeat(3,520px);gap:16px} .cell{background:#fff;border-radius:8px;overflow:hidden} .cell h4{margin:0;padding:6px 10px;font:600 12px sans-serif;background:#222;color:#fff}</style>
${COMPONENTS.map((c) => `<div class="cell"><h4>${c.group} · ${c.name} · ${c.state}</h4><div class="amb-root">${c.html}</div></div>`).join('\n')}`
writeFileSync(join(out, 'contact.html'), sheet)
console.log(`${COMPONENTS.length} componenten, ${COLORS.length} kleuren -> ${out}`)
