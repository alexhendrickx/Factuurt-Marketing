# Site design inventory (Ambacto marketing site)

Snapshot of `src/components/{sections,ui,mockups}` and `src/styles/tokens.css` on commit `4ee893a`
(2026-12-11). Input for Phase 2 of `products/faktuurt/.dispatch/brief-2026-12-09-site-redesign.md`
(bootstrap the site handbook). Read-only: no UI changed.

Mapping source: `products/faktuurt/mobile` `designsysteem/tokens.mjs` on mobile `origin/main` `60c4855`
(the main checkout of mobile has no `designsysteem/` folder yet; the file was read with `git show`).

How the counts were made: a one-off script walked `src/` (tests and the synced `src/domain/` excluded),
counted `import` lines and `<Name` JSX tags per component, and matched class names with regexes.
Tailwind sizes are converted at 1 unit = 4 px, 1 rem = 16 px.

## 1. Components and use counts

"Uses" = JSX render sites outside the component's own file. "Tests" = test files that mention it.

### sections (12)

| Component | Uses | Rendered from | Tests |
|---|---|---|---|
| Hero | 1 | `app/page.tsx` | - |
| ProblemStrip | 1 | `app/page.tsx` | - |
| WorkflowSpine | 1 | `app/page.tsx` | via `content/__tests__/workflow.test.ts` (content only) |
| DemoOfferte | 1 | `app/page.tsx` | - |
| FeatureGrid | 1 | `app/page.tsx` | - |
| Offline | 1 | `app/page.tsx` | `content/__tests__/offline.test.ts` (content only) |
| VoorWie | 1 | `app/page.tsx` | - |
| Faq | 1 | `app/page.tsx` | - |
| SlotCta | 1 | `app/page.tsx` | `content/__tests__/slotCta.test.ts` (content only) |
| BetaSignup | 1 | `app/page.tsx` | `sections/__tests__/BetaSignup.test.tsx` |
| Contact | 1 | `app/page.tsx` | - |
| Footer | 1 | `app/page.tsx` | `content/__tests__/footer.test.ts` (content only) |

### ui (8)

| Component | Uses | Rendered from | Tests |
|---|---|---|---|
| SectionShell | 11 | every section except Footer | - |
| Button | 7 | Hero ×2, DemoOfferte, SlotCta, WorkflowSpine, MobileBottomCta, StickyTopbar | - |
| DeviceFrame | 5 | Hero, DemoOfferte, FeatureGrid, Offline, WorkflowSpine | - |
| LegalPage | 2 | `app/privacy/page.tsx`, `app/voorwaarden/page.tsx` | - |
| Accordion | 1 | Faq | `lib/__tests__/accordion.test.ts` (logic) |
| ScreenshotCarousel | 1 | Hero | - |
| StickyTopbar | 1 | `app/page.tsx` | - |
| MobileBottomCta | 1 | `app/page.tsx` | `ui/MobileBottomCta.test.tsx` |

### mockups (4)

| Component | Uses | Rendered from | Tests |
|---|---|---|---|
| MockupChrome | 3 | FactuurCard, OfferteCard, WerkbonCard | - |
| OfferteCard | 3 | DemoOfferte ×2, WorkflowSpine | via `workflow.test.ts` |
| WerkbonCard | 3 | DemoOfferte ×2, WorkflowSpine | via `workflow.test.ts` |
| FactuurCard | 1 | WorkflowSpine | via `workflow.test.ts` |

## 2. Dead components

None. All 24 components are rendered at least once. No unused exports were found in the three folders.

## 3. Duplicates and merge candidates

| # | What repeats | Where | Merge proposal |
|---|---|---|---|
| D1 | Section title: `<h2 className="text-display-sm font-bold tracking-tight …">` | 10 sections + LegalPage (BetaSignup overrides with `md:text-4xl md:leading-[1.12]`) | One `SectionHeading` primitive in `ui/` (optional eyebrow + lead). Removes 11 copies and the one-off override. |
| D2 | Two lead forms with the same skeleton: `useState` status + errors, `fetch` to an API route, honeypot `absolute left-[-9999px] h-0 w-0`, field markup with `min-h-[44px]`/`min-h-[48px]`, error text in `text-error` | `BetaSignup` (`/api/beta`), `Contact` (`/api/contact`) | Shared `FormField` + `Honeypot` + a `useLeadForm` hook. Whether both forms stay on the page is a redesign choice (see questions). |
| D3 | Two sticky CTAs | `StickyTopbar` (desktop + mobile top) and `MobileBottomCta` (mobile bottom) | Keep both for now; the redesign brief picks the main CTA, after which one CTA source of truth (`content/`) feeds both. |
| D4 | Touch-target height written by hand | `min-h-[44px]` ×13, `min-h-[48px]` ×3, `min-h-[56px]` ×1 | One token `--spacing-tap: 44px` (= mobile `tap-min`) and use `min-h-tap`. 48/56 map to mobile `button-normal` 56 or go to 44. |
| D5 | Phone frame width | `max-w-[300px]` in DeviceFrame and DemoOfferte ×2 | DemoOfferte should reuse DeviceFrame's width via a token or prop. |
| D6 | Brand colors copied into image routes | `app/icon.tsx`, `app/opengraph-image.tsx` (hex literals, see §4) | Import from one TS mirror of the tokens. `next/og` cannot read CSS variables. |

Already merged well: the three mockup cards share `MockupChrome`; all sections share `SectionShell`.

## 4. Hard-coded colors

Components use token utilities only (no `gray-*`, `blue-*`, `white`, `black` classes). The literals live
outside `tokens.css` in two image routes:

| File:line | Value | Token it copies |
|---|---|---|
| `src/app/icon.tsx:18` | `#2563eb` | `--color-primary` |
| `src/app/icon.tsx:19` | `#ffffff` | `--color-surface` |
| `src/app/opengraph-image.tsx:20` | `#2563eb`, `#172554` | `--color-primary`, `--color-cta-block` |
| `src/app/opengraph-image.tsx:21` | `#ffffff` | `--color-surface` |
| `src/app/opengraph-image.tsx:28` | `#dbeafe` | `--color-cta-block-ink` |
| `src/app/opengraph-image.tsx:31` | `#bfdbfe` | **no token** (blue-200) |

Opacity variants made from tokens (allowed, but each is a value the handbook must name):
`border-ink/10` ×11, `ring-ink/10` ×3, `ring-ink/15` ×3, `border-ink/15` ×2, `ring-ink/25`, `border-ink/5`,
`border-ink/30`, `divide-ink/10`, `text-ink-muted/60`, `bg-surface/90`, `bg-surface/95`, `bg-surface/15`,
`border-surface/15`, `bg-primary/50`, `bg-success/5`, `bg-success/10`, `border-success/30`,
`bg-warning/5`, `border-warning/30`.

Token color use (top): `text-ink` 51, `text-ink-muted` 49, `ring-primary` 15, `text-surface` 14,
`bg-surface` 13, `bg-surface-alt` 13, `text-primary` 9, `bg-primary` 8, `text-error` 7, `text-success` 6,
`text-cta-block-ink` 5. Every color token in `tokens.css` is used at least once. Unused tokens:
`--radius-sm` and `--radius-md` (no `rounded-sm`/`rounded-md` anywhere).

## 5. Hard-coded font sizes

Tokens used: `text-display` (Hero), `text-display-sm` (9 sections + LegalPage). Everything else is the
Tailwind default scale:

| Class | px | Count | Files |
|---|---|---|---|
| `text-sm` | 14 | 44 | most sections, mockups, Footer, LegalPage, StickyTopbar |
| `text-lg` | 18 | 16 | section leads (every section), StickyTopbar |
| `text-base` | 16 | 10 | Button, forms, mockups, LegalPage, StickyTopbar |
| `text-xs` | 12 | 6 | mockups, DemoOfferte |
| `text-2xl` | 24 | 2 | BetaSignup, WorkflowSpine |
| `text-xl` | 20 | 1 | LegalPage |
| `text-4xl` | 36 | 1 | BetaSignup (`md:` override of the section title) |

Inline sizes: `opengraph-image.tsx` uses `fontSize` 88 / 44 / 28 and `letterSpacing: '-0.03em'`.
Arbitrary line height: `md:leading-[1.12]` (BetaSignup). Weights: `font-bold` (titles), `font-semibold`,
`font-medium`; `tracking-tight` on every section title, `tracking-wide` once (WerkbonCard).

## 6. Hard-coded spacing and sizes

Section rhythm uses the token `py-section` (`--spacing-section`). Container: `max-w-6xl px-4 sm:px-6 lg:px-8`
in SectionShell. All other spacing is the Tailwind 4 px scale. Top values:
`gap-4` 12, `mt-4` 12, `px-4` 11, `px-6` 11, `gap-3` 8, `mt-12` 8, `mt-1` 7, `mt-2` 7, `mt-6` 6, `gap-8` 6,
`py-3` 5, `px-8` 5, `mt-8` 5, `gap-2` 5, `space-y-3` 5.

Steps off the mobile spacing scale (4/8/12/16/20/24/32): `mt-0.5` (2 px) ×4, `mt-1.5` (6 px) ×4,
`px-7` (28), `mt-10`/`gap-10`/`py-10` (40), `p-11`/`h-11 w-11` (44), `mt-12`/`gap-12`/`py-12`/`p-12` (48),
`py-16` (64), `h-20` (80), `py-24` (96).

Arbitrary values (`-[…]`):

| Value | Count | Where |
|---|---|---|
| `min-h-[44px]` | 13 | Accordion, Button, Contact, DemoOfferte ×4, Footer ×2, SlotCta, WorkflowSpine, LegalPage |
| `min-h-[48px]` | 3 | BetaSignup |
| `min-h-[56px]` | 1 | BetaSignup |
| `max-w-[300px]` | 3 | DeviceFrame, DemoOfferte ×2 |
| `left-[-9999px]` | 2 | honeypot in BetaSignup, Contact |
| `min-[560px]:` breakpoint | 2 | BetaSignup |
| `md:gap-[18px]` | 1 | BetaSignup |
| `rounded-[2.5rem]`, `rounded-[1.75rem]`, `border-[10px]`, `aspect-[390/844]` | 1 each | DeviceFrame |
| grid templates (`[5fr_7fr]`, `[2rem_1fr]`, `[1fr_auto]`, `grid-rows-[0fr/1fr]`) | 5 | BetaSignup, Accordion |

Inline styles: `perspective: 1000` (DemoOfferte:178), safe-area padding (MobileBottomCta:35),
`marginTop` 24/40 and `maxWidth` 900 (opengraph-image).

Radius: `rounded-lg` 13, `rounded` 5, `rounded-full` 3, `rounded-xl` 3, `rounded-2xl` 1.
Shadows: `shadow-sm`, `shadow`, `shadow-md` (MockupChrome), `shadow-xl` (DeviceFrame), one each.

## 7. Token mapping: site `tokens.css` → mobile `designsysteem/tokens.mjs`

Status: **same** = equal value; **close** = same role, value differs; **conflict** = same role, other
brand value; **site only** / **mobile only** = no counterpart.

### Colors

| Site token | Site value | Mobile token | Mobile value | Status |
|---|---|---|---|---|
| `--color-primary` | `#2563eb` (blue) | `primary` | `#1a4731` (green) | **conflict** |
| `--color-primary-hover` | `#1d4ed8` | `primary-hover` | `#15392a` | **conflict** |
| `--color-success` | `#16a34a` | `success` | `#16a34a` | same |
| `--color-warning` | `#d97706` | `warning` | `#d97706` | same |
| `--color-error` | `#dc2626` | `danger` | `#dc2626` | same value, other name |
| `--color-surface` | `#ffffff` | `surface` | `#ffffff` | same |
| `--color-surface-alt` | `#f9fafb` | `bg` (`#f5f6f5`) or `surface-2` (`#f0f2f1`) | | close |
| `--color-ink` | `#111827` | `text` | `#1a1f1c` | close |
| `--color-ink-muted` | `#4b5563` | `muted` | `#6b7570` | close (check 4.5:1 on `bg`, see mobile note) |
| `--color-cta-block` | `#172554` (blue-950) | none; nearest `primary` `#1a4731` | | site only |
| `--color-cta-block-ink` | `#dbeafe` | `op-groen-midden` `rgba(255,255,255,0.62)` | | site only |
| `ink/10`, `ink/15` (opacity) | | `border` `rgba(0,0,0,0.09)`, `border-strong` `rgba(0,0,0,0.16)` | | close |
| `bg-success/10` | | `success-dim` `#dcfce7` | | close |
| `bg-warning/5` | | `warning-dim` `#fef3c7` | | close |
| - | | `primary-dim`, `info`, `info-dim`, `danger-dim`, `muted-light`, `scrim`, `status-*`, `avatar-*` | | mobile only |

### Radius

| Site token | Site value | Mobile token | Mobile value | Status |
|---|---|---|---|---|
| `--radius-sm` | 8 px | `radius-sm` | 10 px | close |
| `--radius-md` | 12 px | `radius-step` | 14 px | close |
| `--radius-lg` (`rounded-lg`, 13 uses) | 16 px | `radius` | 16 px | same |
| `--radius-xl` | 20 px | none | | site only |
| `rounded-full` | | `radius-pill` | 999 px | same |
| `rounded` (Tailwind default 4 px) | 4 px | `radius-xs` | 6 px | close |
| DeviceFrame 40 px / 28 px | | `radius-sheet` 28 px (inner) | | close |

Note: `--radius-*` in Tailwind 4 overrides `rounded-sm/md/lg/xl`, so `rounded-lg` in components is 16 px.

### Type

| Site | Value | Mobile style | Value | Status |
|---|---|---|---|---|
| `--font-sans` | Inter (next/font) | `families.sans` | Inter | same |
| `--text-display` | clamp(36–64 px), lh 1.1 | `app-header` | 32 px / 800 | site only (marketing scale) |
| `--text-display-sm` | clamp(28–44 px), lh 1.15 | `display-small` | 28 px / 700 | close at 375 px |
| `text-2xl` | 24 px | `display-large` | 24 px / 700 | same size |
| `text-xl` | 20 px | `display-medium` | 20 px / 600 | same size |
| `text-lg` | 18 px | none (17 `title-large`) | | close |
| `text-base` | 16 px | `body-large` / `headline-medium` | 16 px | same size |
| `text-sm` | 14 px | `body-medium` | 14 px | same size |
| `text-xs` | 12 px | `body-small` / `label-medium` | 12 px | same size |
| `text-4xl` | 36 px | none | | site only |

### Spacing and sizes

| Site | Value | Mobile | Value | Status |
|---|---|---|---|---|
| Tailwind `1/2/3/4/5/6/8` | 4–32 px | `space-4` … `space-32` | 4–32 px | same scale |
| `--spacing-section` | clamp(64–112 px) | none (`space-32` largest) | | site only |
| `min-h-[44px]` | 44 px | `tap-min` | 44 px | same, not a site token yet |
| `min-h-[56px]` | 56 px | `button-normal` | 56 px | same, not a site token yet |
| `min-h-[48px]` | 48 px | `button-mid` 50 px | | close |

### Shadows

| Site | Mobile | Status |
|---|---|---|
| `shadow-sm` / `shadow` | `shadow-card` | close |
| `shadow-md` (MockupChrome) | `shadow-card-elevated` | close |
| `shadow-xl` (DeviceFrame) | none | site only |

## 8. What this means for the redesign

1. The biggest gap is brand color: the site is still blue (`#2563eb`, from the old Factuurt app), the
   app is Ambacto green (`#1a4731`). This is an owner call (see open question below), not changed here.
2. Neutrals, success, warning, error, font family, 4 px spacing and the 16 px card radius already line
   up or sit close; a redesign can adopt the mobile values with little visual risk.
3. Handbook bootstrap work, smallest first: add `tap`/`button` size tokens (D4), a `SectionHeading`
   primitive (D1), a TS mirror of the colors for `icon.tsx`/`opengraph-image.tsx` (D6), then a guard test
   that fails on hex literals and arbitrary color values outside `tokens.css`.

## 9. Open questions for the owner (nothing decided here)

- **Q1 Brand color of the site.** A: switch the site to the mobile green set (`primary`, `text`, `muted`,
  `bg`) in the redesign. B: keep blue. C: green for brand surfaces, keep blue only for links.
  Recommendation: A, so site, app and store screenshots show one brand.
- **Q2 Two forms on one page (BetaSignup + Contact).** A: keep one form whose type follows the main CTA
  picked in the brief's question round. B: keep both. C: decide after the marketing lens verdict.
  Recommendation: C, it belongs in the brief's single question round.
