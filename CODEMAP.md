# CODEMAP: Ambacto marketing site

Read this first, then open only the files it points to. A PR that adds, moves or renames a
feature updates this file in the same PR.

## Page

| What | Files |
|---|---|
| One-pager, section order | `src/app/page.tsx` |
| Font (Inter), metadata, JSON-LD, `amb-js` flag | `src/app/layout.tsx` |
| Legal pages | `src/app/privacy/page.tsx`, `src/app/voorwaarden/page.tsx`, `src/components/ui/LegalPage.tsx`, copy in `src/content/legal.ts` |
| Favicon, OG image | `src/app/icon.tsx`, `src/app/opengraph-image.tsx` (colours from `src/styles/tokens.ts`) |

## Sections (one component + one scoped CSS file each, copy in `src/content/`)

| Section (anchor) | Component | Copy |
|---|---|---|
| Menu bar | `src/components/sections/Nav.tsx` | `src/content/nav.ts` |
| Hero (`#top`) | `src/components/sections/Hero.tsx` | `src/content/hero.ts` |
| Hoe het werkt (`#hoe`): swipe rail of three app screens | `src/components/sections/Hoe.tsx` | `src/content/hoe.ts` |
| Marge (`#marge`) | `src/components/sections/Marge.tsx` | `src/content/marge.ts` |
| Voor de ploeg (`#ploeg`) | `src/components/sections/Ploeg.tsx` | `src/content/ploeg.ts` |
| Vragen (`#vragen`) | `src/components/sections/Faq.tsx` | `src/content/faq.ts` |
| Demo form (`#demo`) | `src/components/sections/Demo.tsx` -> `src/components/ui/DemoForm.tsx` | `src/content/demo.ts` |
| Footer | `src/components/sections/Footer.tsx` | `src/content/footer.ts` |

## Shared components (handbook: `designsysteem/`, run `node designsysteem/gen.mjs`; artifact https://claude.ai/artifact/UtX8n4WXZ7kXqr7pSSAj73)

| Component | File | Used by |
|---|---|---|
| `AppGsm` (a real app screen in a phone frame; `shot` from `CLIPS`, `crop` heel/top, label "Voorbeeld uit de app") | `src/components/ui/AppGsm.tsx` | Hero, Hoe |
| App screens (`CLIPS`: slug + size) and their import from growth `public/clips` | `scripts/screenshot-manifest.ts`, `scripts/import-clips.ts` (`npm run screenshots:clips`) | AppGsm |
| Example job data (one source for every number; matches the `werkbon-marge` screen) | `src/content/voorbeeldJob.ts` | MargeKaart, Marge, hero alt text |
| `MargeKaart` (the sum; + `MargeStage` wrapper) | `src/components/ui/MargeKaart.tsx` | Marge |
| `BasMoment` + `BasRoute` (mascot, 2 moments: marge, demo; D-022) | `src/components/bas/` (copy `src/content/bas.ts`) | Marge, Demo |
| `DemoForm` (`layout` flag) | `src/components/ui/DemoForm.tsx` | Demo |
| Reveal and count-up | `src/components/ui/MotionRoot.tsx`, `src/lib/motion.ts`, classes in `src/styles/base.css` | every section |

## Core rules: the one place that owns them

| Rule | Owner |
|---|---|
| Colours, radius, spacing, type scale | `src/styles/tokens.css` (TS mirror for image routes: `src/styles/tokens.ts`) |
| Demo lead validation (client and server) | `src/lib/demoSchema.ts` |
| Lead delivery: mail only, never the app database (D-001), rate limit, honeypot | `src/app/api/demo/route.ts` |
| Claims: only what the app proves today | `src/content/__tests__/claims.test.ts` |
| No colour literals outside the tokens | `src/styles/__tests__/colour-literals.test.ts` (ratchet) |
| Site analytics: Vercel Web Analytics, no cookies, only path and valid utm_* leave the page (D-020) | `src/components/analytics/SiteAnalytics.tsx`, `src/lib/analyticsUrl.ts` |
| Posted bio links end in `#beta`: alias anchor in the demo section | `src/components/sections/Demo.tsx`, `e2e/page.spec.ts` ("posted bio link") |
| Phone page (D-021/D-022): at 375x667 the app picture and exactly one demo button in the first screen, page at most 4,000 px; sticky demo button after the hero | `e2e/page.spec.ts` ("phone page") |

## Tests per area

| Area | Command |
|---|---|
| Content and claims | `npx vitest run src/content` |
| Demo schema and route | `npx vitest run src/lib src/app/api` |
| Tokens, colour guard | `npx vitest run src/styles` |
| Bas | `npx vitest run src/components/bas` |
| Page e2e (widths, tap targets, menu, FAQ, form) | `npx playwright test e2e/page.spec.ts` |
| Full gate | `bash scripts/gate.sh` |
