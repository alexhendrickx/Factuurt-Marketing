# Spec: site redesign build (`feat/site-redesign`)

Status: ready to build, 2026-12-13. Owner picks closed on 2026-12-13; decisions D-002 to D-014 live on PR #9
(`feat/merkkleur-groen`), new ones from D-015 in `docs/DECISIONS.md` on this branch.

## Source of truth

The approved mockup `products/faktuurt/.dispatch/mockup-site-redesign/v4-mobiel/page.html` with
`nav=n1, hero=hr1, proof=p1, bas=b8, probleem=l4, hoe=w9, marge=m8, werf=o4, start=s6, faq=f1, demo=d6, footer=ft1`,
the phone pass `m4/pass.css`, and the Bas engine `r6/basroute.js` + `bas.js`. Section order, copy and layout come
from there. Not built: Tom (D-013), d7, any variant not listed.

## Scope

- Replace the old one-pager (Hero, ProblemStrip, WorkflowSpine, DemoOfferte, FeatureGrid, Offline, VoorWie, SlotCta,
  BetaSignup, Contact, StickyTopbar, MobileBottomCta, ScreenshotCarousel, DeviceFrame, mockups/) with the 12 sections.
  Obsolete components, content files and tests go in the same PR.
- One demo form (D-007) on `/api/demo` (mail only, D-001). `/api/beta` and `/api/contact` go.
- Shared components per the handbook: `Document`, `MargeKaart`, `BasMoment`, `DemoForm` (layout flag).
- Tokens follow the Ambacto app (green, D-004). Image routes read a TS mirror.
- Legal pages stay; privacy text follows the single form.

## Acceptance criteria

1. `npm run type-check`, `npm run lint`, `npm test`, `npm run build` green.
2. At 375, 768, 1024 and 1440 px: `scrollWidth - clientWidth <= 0`, measured after scrolling through the whole page
   (all reveals and Bas moments played), and again with reduced motion.
3. Every visible link, button, input, radio label and checkbox has a hit area of at least 44 x 44 px
   (radios measured on their label, the hidden input excluded), with the menu open and every FAQ item open.
4. Below 900 px the menu button opens and closes the menu (click and Escape); links close it.
5. Every FAQ item opens and shows its answer.
6. The demo form shows field errors on an empty submit, and a valid submit against the local stack reaches the
   thank-you state through the real `/api/demo` route, with Resend pointed at a local stub (no real mail, no
   production).
7. Visible copy per section equals the mockup's `innerText`, apart from the changes logged in D-015 and later.
8. Reduced motion: no `.amb-rv` element stays at opacity 0, every count-up shows its final value, Bas shows end
   poses only and never animates.
9. Bas: on >= 768 px four moments (hero, hoe, marge, demo); below 768 px two (hero, demo). Each plays once, never
   replays, at most one figure in the viewport, and he never covers text, a number, a field or a button
   (the 1024 px werkbon-date overlap is accepted by the owner).
10. No colour literal outside `src/styles/tokens.css` and `src/styles/tokens.ts` (grep).
11. No "gratis" anywhere in `src/` (test), and no price (D-008).
12. Screenshots at the four widths in the report.

## Edge cases

- No JS: every section is readable (reveal classes only hide content once `html.amb-js` is set), numbers render
  their final value from the server HTML.
- Form: honeypot filled -> fake ok; rate limit 5 per 10 min per IP -> 429 shown as the generic error;
  route not configured (no Resend) -> 503 shown as the generic error with a mail link; double submit blocked
  while sending; `bedrijf` optional; consent required.
- Phone (< 600 px): Hoe crops werkbon and factuur to a max height with a fade and keeps the totals row; Werf crops the
  offerte; the sticky nav demo button hides while the hero button or the form is on screen.
- Resizing across 900 px closes an open menu.
- Anchor jumps land below the sticky bar (`scroll-padding-top`).
- Very wide screens (1920, 2560): the container caps at 1280 px.

## Not in this PR

Real app PDFs instead of drawings (D-011), photos (none in the picked set), Tom, analytics, deploy.

## Review findings (Opus polish review, 2026-12-13)

Applied in this build ([polish]):
- Start: the visible card's demo button is clickable from 900 px; on a phone it also hides the nav demo button (#1).
- Werf sits on the grey `--bg` band, so Start no longer reads as the end of Werf (#6).
- Hoe: 24 px between the Voorbeeld pill and step 1 below 900 px (#7).
- Dimmed steps in Hoe and Start have an opacity floor of 0.6 (#8).
- Start's last step is one stage tall, no empty screen before the link (#9).
- Demo heading and bullets are left-aligned on a phone (#11).
- Document crop keeps the grand total in a band under the fade (handbook rule; the werkbon crop already ends under its hours total).

Owner decisions: D-015 (per werkbon), D-016 (footer), D-017 (zaakvoerder line stays), D-018 (promise stays; repetition design pass as mockup variants o7/s7/d8, not built).

Open: #10 (Hoe werkbon "Duur" column tight at 375 px) is checked in the screenshots; the column fits inside the sheet in this build.
