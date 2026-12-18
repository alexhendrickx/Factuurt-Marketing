# Live-ready checklist: the redesign on ambacto.be

ambacto.be already serves `main` (the old one-page site). "Going live" means merging PR #12 (`feat/site-redesign`) and then PR #13 (`feat/site-keuzes`) into `main`; Vercel then deploys it to ambacto.be. Checked on 2026-12-18 on branch `feat/site-keuzes` with #12 and current `main` merged in.

| # | Item | State | Evidence or what is left |
|---|---|---|---|
| 1 | Margin gate (D-019): margin bugs fixed and retested | waived (D-020) | Web PR #127 (F2) is still open. The owner chose to go live before it on 2026-12-18. |
| 2 | D-017: a MEDEWERKER never sees margin or cost price | done | Web `main` has #97 and #108 (D-058). |
| 3 | Legal business details in the footer and privacy page | **open** | Footer shows "Alex Hendrickx · info@ambacto.be". `ondernemingsnummer` and `address` in `src/content/footer.ts` are empty, so they do not render. The privacy page shows the placeholder "[Bedrijfsnaam, ondernemingsnummer en adres in te vullen.]" (`src/content/legal.ts`). Belgian law asks for the company number and a geographic address on a business site. Owner gives both. |
| 4 | Footer activity line matches the page | open, small | Footer says "zelfstandige elektriciens"; the hero says "elektriciens en installateurs met een ploeg". Pick one when item 3 is filled. |
| 5 | Analytics and consent | ok | Vercel Web Analytics (D-020): no cookies, nothing stored on the device, only path and valid `utm_*` sent. Privacy text names it, its basis and Vercel as processor, so no banner. The demo form has its own consent box. |
| 6 | Only claims that are live | ok | Checked against the BLUEPRINT ledger: margin per werkbon (C07), nacalculatie (C09), works offline (C30), UBL and Billit import (C19, C20), start with ondernemingsnummer (C32) are `live`. Peppol is answered "Nog niet" (C17 `idea`). No "gratis", "AI", "slim" or "FaktuurT" on the page. The lines PR #11 removed are not in the redesign (#11 merged into an already-merged branch, so its fix never reached `main`; the redesign replaces those files). |
| 7 | Posted links keep working | ok | Bio links on Instagram, TikTok, YouTube and LinkedIn end in `#beta`; the form section now has a `#beta` alias. E2E test "a posted bio link (#beta) lands on the form and the mail names its source". |
| 8 | Lead mail subject changes | ok, owner informed | "Nieuwe beta-lead" becomes "Nieuwe demo-aanvraag". The Friday count in the growth repo (`docs/RESULTS.md` §3) searches both. |
| 9 | Checks | ok | `type-check`, `lint`, vitest 97/97, Playwright 16/16 (375, 768, 1024, 1440 px; menu, FAQ, tap targets, form to a local Resend stub), `next build`. #12 alone: type-check, vitest 93/93, build. Page height at 375 px: 8,913 px (ceiling 9,000). |
| 10 | Leftover test data | done | On the owner's yes (2026-12-18) the 2 test rows, schema `marketing` and the unused RPC `public.submit_beta_lead` (service_role only, no app code calls it) were dropped from the app's Supabase project, as D-001 planned. |

Live on the owner's word (D-020). Item 3 still needs the owner's company number and address.
