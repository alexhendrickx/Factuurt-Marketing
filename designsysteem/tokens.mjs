// Ambacto site tokens, copied one to one from src/styles/tokens.css (the only colour source).
// One source for the handbook: gen.mjs writes tokens.json and the first tokens.css from this file.
// Change a value in tokens.css first, then here; never the other way round.

const c = (name, value, usage) => ({ name, value, usage })
export const COLORS = [
  c('primary', '#1a4731', 'Ambacto-groen. Hoofdknop, groene banden (MargeKaart-strook, Hero-knop), focusrand. Witte tekst erop.'),
  c('primary-hover', '#15392a', 'Hover op de hoofdknop.'),
  c('primary-dim', '#e8f4ed', 'Zachte groene achtergrond: badge, gekozen stap, tekst op groen (on-green).'),
  c('bg', '#f5f6f5', 'Achtergrond van de pagina.'),
  c('surface', '#fff', 'Kaarten, het papier van een Document, invoervelden.'),
  c('surface-2', '#f0f2f1', 'Rustige tweede achtergrond: vlakken in een kaart, uitgeschakeld.'),
  c('text', '#1a1f1c', 'Hoofdtekst op bg, surface en surface-2.'),
  c('muted', '#4b5563', 'Tweede tekst. Bewust donkerder dan de app (#6b7570): die haalt 4,5:1 niet op bg (D-004).'),
  c('border', 'rgba(26, 31, 28, 0.09)', 'Haarlijn rond kaarten en lijsten.'),
  c('border-strong', 'rgba(26, 31, 28, 0.16)', 'Rand van invoervelden.'),
  c('status-groen-bg', '#eaf3de', 'Status geslaagd of betaald (achtergrond).'),
  c('status-groen-fg', '#3b6d11', 'Tekst bij status-groen-bg.'),
  c('status-teal-bg', '#e1f5ee', 'Status getekend (achtergrond).'),
  c('status-teal-fg', '#0f6e56', 'Tekst bij status-teal-bg.'),
  c('status-amber-bg', '#faeeda', 'Status let op (achtergrond).'),
  c('status-amber-fg', '#854f0b', 'Tekst bij status-amber-bg.'),
  c('status-rood-bg', '#fcebeb', 'Status fout of te laat (achtergrond). Ook de foutmelding in DemoForm.'),
  c('status-rood-fg', '#a32d2d', 'Tekst bij status-rood-bg. Via --color-error ook de foutkleur in Tailwind.'),
  c('warning', '#d97706', 'Let op. Als tekst op wit maar 3,2:1: gebruik status-amber-fg voor tekst.'),
  c('on-green', '{primary-dim}', 'Tekst op een groene achtergrond, eerste niveau (site-uitbreiding).'),
  c('on-green-2', 'rgba(255, 255, 255, 0.72)', 'Tekst op een groene achtergrond, tweede niveau (site-uitbreiding).'),
  c('on-green-line', 'rgba(255, 255, 255, 0.4)', 'Lijnen van het rekenblad op de groene band van MargeKaart.'),
  c('paper-ink', '#1a1f1c', 'Inkt van een Document: zwart en grijs (D-011).'),
  c('paper-ink-2', '#5f6661', 'Tweede inkt van een Document.'),
  c('paper-rule', 'rgba(26, 31, 28, 0.14)', 'Lijnen en rand van een Document.'),
  c('marge-kosten', '#b7d3c2', 'MargeKaart-balk: geplande kosten.'),
  c('marge-meer', '#f0a93b', 'MargeKaart-balk: kosten boven plan.'),
  c('hero-stage', '#e4eee8', 'Hero: getint vlak achter de factuur.'),
]

const t = (name, value, usage) => ({ name, value, usage })
export const SPACING = [
  t('gutter', '20px', 'Zijrand van de pagina op een telefoon; 32 px vanaf 768, 40 px vanaf 1280.'),
  t('sec', '64px', 'Ruimte boven en onder een sectie; 80 px vanaf 768, 96 px vanaf 1280, 112 px vanaf 1440, 120 px vanaf 1920.'),
]
export const RADIUS = [
  t('radius', '16px', 'Kaarten en knoppen (zelfde als de app).'),
  t('radius-sm', '10px', 'Invoervelden en kleine tegels.'),
  t('radius-sheet', '28px', 'Grote vlakken zoals de Hero-stage.'),
  t('radius-pill', '999px', 'Badges en pillen.'),
]
export const SHADOW = [
  t('shadow', '0 1px 3px rgba(26, 31, 28, 0.08), 0 1px 2px rgba(26, 31, 28, 0.06)', 'Kaart in rust.'),
  t('shadow-up', '0 4px 12px rgba(26, 31, 28, 0.1), 0 2px 4px rgba(26, 31, 28, 0.06)', 'Kaart die boven de rest ligt.'),
  t('shadow-float', '0 24px 60px -12px rgba(26, 31, 28, 0.22), 0 8px 20px -8px rgba(26, 31, 28, 0.12)', 'Zwevende kaart (LekKaart).'),
  t('shadow-bar', '0 2px 12px rgba(26, 31, 28, 0.08)', 'Vaste balk bovenaan (Nav).'),
  t('shadow-paper', '0 1px 2px rgba(26, 31, 28, 0.08), 0 18px 40px -16px rgba(26, 31, 28, 0.3)', 'Het vel van een Document.'),
]
export const SIZE = [
  t('tap', '44px', 'Kleinste tikvlak (zelfde als tap-min in de app). Alles wat je kan aantikken.'),
  t('container', 'min(1280px, 100vw - 2 * var(--gutter))', 'Breedte van de inhoud: maximaal 1280 px.'),
]

const s = (name, fontSize, fontWeight, extra = {}) => ({ name, fontSize, fontWeight, ...extra })
export const TYPE = {
  families: {
    sans: "var(--font-inter), system-ui, -apple-system, 'Segoe UI', sans-serif",
    mono: 'var(--font-plex-mono), ui-monospace, Menlo, monospace',
  },
  groups: [
    { name: 'Koppen', family: 'sans', styles: [
      s('h1', 'clamp(36px, 2.2vw + 22px, 64px)', 800, { lineHeight: 1.04, letterSpacing: '-0.035em', sample: 'Weet je wat je verdient?', usage: 'Titel van de Hero.' }),
      s('h2', 'clamp(30px, 1.3vw + 22px, 46px)', 800, { lineHeight: 1.08, letterSpacing: '-0.03em', sample: 'Zo werkt het', usage: 'Titel van een sectie.' }),
      s('h3', '20px', 700, { lineHeight: 1.3, sample: 'Offerte', usage: 'Kop van een stap of kaart.' }),
    ] },
    { name: 'Tekst', family: 'sans', styles: [
      s('lead', 'clamp(17px, 0.3vw + 15px, 20px)', 400, { lineHeight: 1.6, sample: 'Offerte, werkbon en factuur in een flow.', usage: 'Inleiding onder een titel.' }),
      s('body', '17px', 400, { lineHeight: 1.6, sample: 'Je maakt de offerte op je gsm.', usage: 'Lopende tekst.' }),
    ] },
  ],
}
