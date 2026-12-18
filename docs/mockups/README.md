# Mobile-first mockups (2026-12-18)

Mockups only; nothing here is built. `mobiel-a.html` and `mobiel-b.html` differ only in the first screen. Images are real app screens copied from `growth/public/clips/` (made-up customer Jan Peeters).

## What is wrong with the live page at 375 px
1. Zero images: no real app screen anywhere, only drawn documents.
2. The first screen is text plus a factuur with btw totals; the margin card sits below the fold.
3. Two actions in the first screen (button and "Bekijk hoe het werkt").
4. Werf is 1,904 px: a hand-drawn phone with an hours table to scroll through.
5. 8,935 px and 10 sections; Marge (1,042 px) repeats the hero's € 1,360.

## Research (5 trade-software sites, read as text)
- Jobber: headline, two CTAs, rating; phone screens only further down; long (~11 sections).
- Tradify: contractor photo, rating, one trial CTA; one screenshot per workflow step; long.
- ServiceM8: headline, phone and laptop screenshots right under it; ~9 sections.
- Fergus: sign-up form in the hero; screens in feature tabs; ~15 sections.
- Housecall Pro: email field plus CTA; little product UI; ~9 sections.
Pattern: one headline, one action, a trust line under it, one real screen per step.

## Measured (Playwright, 375 × 667, FAQ open)
| | A | B |
|---|---|---|
| Height | 3,681 px | 3,655 px |
| Horizontal scroll | none | none |
| h1 | 1 | 1 |
| Targets under 44 px | 0 | 0 |
| Product + one action in first screen | yes | yes |

## Claims
Only blueprint-live items: margin per werkbon (C07), signing and photos on the werkbon (C04, C05), invoice from the signed price (C10), employees see no cost price or margin (C27). Margin "always correct" (C63) is spec only, so the page does not say it. No offline, push, price or customer names.
