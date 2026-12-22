# Inventaris: Ambacto marketingsite

Momentopname van `src/components/{ui,sections}`, `src/styles/{tokens.css,base.css}` en `src/app` op branch `feat/site-redesign` (2026-12-13). Alleen lezen: er is geen UI veranderd. De eerdere inventaris (PR #8, commit `4ee893a`) beschreef de oude site (SectionShell, DeviceFrame, mockups) en is achterhaald; deze vervangt hem. `src/components/bas/` wordt door een andere agent gebouwd en is hier niet geïnventariseerd.

> **Bijgewerkt 2026-12-19 (variant A, D-021/D-022).** Weg: Document, LekKaart, HeroStage, HoeTabs, HoeTracker en de secties Proof, Probleem, Werf en Start. `WerkbonGsm` werd `AppGsm` (echt app-scherm uit `CLIPS`), `MargeKaart` heeft alleen nog de som, nieuwe sectie Ploeg. Weg uit `tokens.css`: `on-green-2`, `paper-ink-2`, `paper-rule`, `marge-kosten`, `marge-meer`, `hero-stage`, `mono` (en IBM Plex Mono). De tabellen hieronder zijn de stand van 2026-12-13; rijen over weggevallen onderdelen gelden niet meer.

"Gebruik" telt de JSX-plekken buiten het bestand zelf (tests en het gesyncte `src/domain/` niet meegeteld).

## 1. Tokens

Bron: `src/styles/tokens.css`, de enige plek voor kleur. Namen en waarden volgen de app (`mobile/designsysteem`), groen merk per D-002 en D-004. Afwijkingen: `muted` is #4b5563 (de app-waarde haalt 4,5:1 niet op `bg`), en de site-uitbreidingen `on-green*`, `paper-*`, `marge-*`, `hero-stage`, schaduwen en de typeschaal.

| Groep | Tokens |
|---|---|
| Kleur uit de app | primary, primary-hover, primary-dim, bg, surface, surface-2, text, muted, border, border-strong, status groen/teal/amber/rood (bg + fg), warning |
| Kleur site | on-green, on-green-2, on-green-line, paper-ink, paper-ink-2, paper-rule, marge-kosten, marge-meer, hero-stage |
| Schaduw | shadow, shadow-up, shadow-float, shadow-bar, shadow-paper |
| Radius | radius 16, radius-sm 10, radius-sheet 28, radius-pill |
| Maat | gutter 20/32/40, sec 64/80/96/112/120, tap 44, container max 1280 |
| Type | h1, h2, h3, lead, body, font, mono, ease |
| Tailwind-brug | `@theme` in tokens.css voor LegalPage (`--color-primary`, `--color-ink`, …) |

`src/styles/tokens.ts` spiegelt vier kleuren voor `app/icon.tsx` en `app/opengraph-image.tsx` (next/og leest geen CSS-variabelen); `__tests__/tokens.test.ts` bewaakt dat de waarden gelijk blijven.

Niet in de site, wel in de app: status grijs/blauw/paars, success, danger, info, muted-light, avatar-kleuren, `space-*`, `button-*`. Ze komen pas in `tokens.css` als een component ze nodig heeft.

## 2. Componenten en gebruik

### ui (8 bestanden, 7 componenten)

| Component | Gebruik | Waar | Tests |
|---|---|---|---|
| Document | 6 | Hero ×3, Hoe ×2 (crop en volledig), Werf | geen |
| MargeKaart | 2 | Hero (`hero`), Marge (`som`) | geen |
| LekKaart | 1 | Probleem | geen |
| DemoForm | 1 | Demo | geen (schema los getest) |
| MotionRoot | 1 | `app/page.tsx` (client, scroll-reveal en count-up) | geen |
| LegalPage | 2 | privacy, voorwaarden | geen |
| HeroStage, MargeStage | 1 + 1 | Hero; MargeKaart `som` | geen |

### sections (11 secties, 4 hulpbestanden)

Nav (+ NavMenu), Hero, Proof, Probleem, Hoe (+ HoeTracker), Marge, Werf, Start (s7, 2026-12-14: StartSteps en StartVisuals weg), Hoe-tabs (HoeTabs, onder 600 px), Faq, Demo, Footer. Elk één keer gerenderd uit `app/page.tsx`.

### Gedeelde klassen (`base.css`)

`amb-wrap`, `amb-h1/h2/h3`, `amb-lead`, `amb-eyebrow`, `amb-tag`, `amb-btn` (+ `-green`, `-white`), `amb-link`, `amb-num`, `amb-rv` (reveal, 23 plekken).

## 3. Dubbel werk en samenvoeg-kandidaten

| # | Wat | Waar | Voorstel |
|---|---|---|---|
| S1 | Drie witte kaarten met elk eigen rand, radius en schaduw | LekKaart (`shadow-float`), MargeKaart (`shadow-float`/`shadow-up`), Document (`shadow-paper`) | Gedeelde basisklasse `amb-card` voor het vlak (surface, rand, radius, tabular-nums). Inhoud blijft apart: zie LekKaart-kaart. Eerst een gedeelde stijl, geen samenvoeging van componenten. |
| S2 (opgelost 2026-12-14, s7) | "Jouw laatste offerte": eigen offerte-vel in Start | `StartVisuals.tsx` `OfferteVisual` (`.sh`, `.sh-top`, `.sh-r`, `.sh-tot` in `Start.css`) | Document tekent al dezelfde offerte uit dezelfde voorbeeldwerf. Alleen inhoud verschilt (de bezoeker zelf, uit `content/start.ts`). Voorstel: `Document` krijgt data via een prop, `OfferteVisual` houdt alleen het monitor-kader. |
| S3 | Hero-kaart tegenover MargeKaart | `MargeKaart variant="hero"` | Geen kopie: zelfde component, twee varianten. Niets samen te voegen. |
| S4 | Twee manieren om een kaart te laten verschijnen | `amb-rv` (MotionRoot) tegenover `is-played` (LekKaart), `HeroStage` en `MargeStage` met eigen timers | Houden, ze betekenen iets anders (eenmalig in beeld tegenover een reeks). Wel één bron voor de vertragingen. |
| S5 | Knop met eigen hoogte per plek | `amb-btn` in base.css, 17 hoogte-waarden in CSS, `min-h-[44px]` in LegalPage | Alles op `var(--tap)`; zie §4. |

Niet samenvoegen: Hero-factuur en Hoe-factuur zijn hetzelfde `Document`; Nav-knop en Demo-knop zijn dezelfde `amb-btn-green`.

## 4. Vaste waarden die nog in de CSS staan

Kleur: **geen** kleurliteral buiten `tokens.css` en `tokens.ts` (gemeten 2026-12-13); de guard `src/styles/__tests__/colour-literals.test.ts` houdt dat zo. Geen `white` of `black`.

Overig (aantal regels, geen tokens):

| Soort | Aantal | Opmerking |
|---|---|---|
| `font-size` in px | 85 | Naast `--h1/h2/h3/body/lead`; veel schaalwaarden in `Start.css` (110 px-regels) en `MargeKaart.css` (71) |
| `border-radius` met eigen getal | 28 | Veel in `cqw` binnen Document en Start (bedoeld, schaalt met het vel) |
| Hoogte of min-hoogte 40 tot 59 px | 17 | Zou `var(--tap)` of een knoptoken moeten zijn |
| `box-shadow` met eigen getal | 0 | Alle schaduwen lopen via tokens |
| Tailwind arbitraire waarden | 1 | `min-h-[44px]` in LegalPage |

PX per bestand: Start 110, MargeKaart 71, Hero 54, DemoForm 54, Hoe 35, LekKaart 33, Nav 29, Werf 25, Demo 19, Footer 19, Faq 13, Proof 13, Probleem 12, Marge 9, Document 8.

## 5. Dode componenten

Geen: elk component in `ui/` en `sections/` wordt gerenderd. `Document` had de prop `compact` voor Werf; die is weg met o7 (2026-12-14). `crop.tablet` zet alleen de factuur in Hoe; `crop.phone` zet geen plek meer (telefoons krijgen `variant="samenvatting"`).

## 4. Desktop D2 (2026-12-19, D-023)

Vanaf 1024 px één DOM met twee hulpklassen in `base.css`: `.amb-dt` (alleen desktop) en `.amb-mb` (alleen onder 1024 px). Onder 1024 px blijft de pagina pixel-gelijk aan variant A.

| Stap | Wat | Waar |
|---|---|---|
| Hergebruik | `AppGsm` (3× in de waaier, 4× in StappenScroll), Hoe-content, Ploeg-h2, Demo | ongewijzigd |
| Aanpassen | `MargeKaart` krijgt `vorm="kort"` (standaard `som`, bestaande aanroep ongewijzigd) | `ui/MargeKaart.tsx` |
| Nieuw | `AppGsmWaaier`, `StappenScroll`, `RollenTabel`, secties `Feiten` en `Start` | `ui/`, `sections/` |

Samenvoeg-kandidaat S4: de Hoe-rail (telefoon) en `StappenScroll` (desktop) tonen dezelfde stappen. Ze blijven apart zolang mobiel vastligt op variant A; bij een nieuwe mobiele ronde kan de rail een vorm van `StappenScroll` worden.
