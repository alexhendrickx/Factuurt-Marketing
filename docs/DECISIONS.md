# Decisions

> Living. Every product and engineering decision the owner made or confirmed for the marketing site, newest first. Read this before asking a question: what is decided here is not asked again. Change a decision by adding a new entry that supersedes the old one; never edit history.

## Log

<!-- newest first -->

### D-019 · Owner picks for the site redesign: o7, s7, d8, phone documents, 9,000 px · 2026-12-13
- **Decision:** (1) The hero line stays "Zie bij elke werkbon wat je eraan verdiend hebt." The site does not go live until the margin bugs are fixed and retested. (2) Variants werf o7 (werkbon on a phone), start s7 (four static steps), demo d8 (three-point timeline). (3) A ceiling of 9,000 px page height at 375 px, reached with the cut list of the team round. (4) Documents on a phone: tabs with summaries in Hoe (pattern C) and the factuur as a summary in the hero (pattern A, `Document variant="samenvatting"`); pattern B dropped. (5) FAQ gets "Verstuurt Ambacto facturen via Peppol?" with "Nog niet."; "Je start gratis" was already gone (PR #10).
- **How it landed (branch `feat/site-keuzes`):** 8,918 px at 375 px with the tallest tab open (was 11,719). The footer stays at its height: the business block is required by the payment provider, so the composer's shorter ft1 footer did not fit. Probleem drops its three rows under 600 px only. Marge drops the "per klant" sentence and keeps the D-017 line. "Bekijk de hele offerte" (mockup A) is not built: the hero stage is decorative (`aria-hidden`) and the full sheets stay from 600 px.
- **Source:** `products/faktuurt/team/2026-12-13-waarom-ambacto.md` (company branch `docs/ambacto-waarom-ambacto`), owner check in `.dispatch/status-waarom-ambacto.md`
- **Decided by:** owner (2026-12-13, own answers)
- **Status:** Active

### D-018 · "We bellen je binnen 2 werkdagen" stays; repetition gets a design pass · 2026-12-13
- **Decision:** The promise stays: the owner and his brother keep it. The page shows it as in the approved mockup for now. The owner asked for a design pass on everything the page repeats (the offerte three times, Start copying the Hoe pattern, the promise six times); three mockup variants (werf o7, start s7, demo d8) wait for his pick before they are built.
- **Applies to:** `src/content/{hero,start,demo}.ts`, mockup `v4-mobiel/slots/{werf/o7,start/s7,demo/d8}.html`
- **Decided by:** owner (2026-12-13, site-bouw question round)
- **Status:** Active

### D-017 · "Marge en kostprijs ziet alleen de zaakvoerder" stays on the page · 2026-12-13
- **Decision:** The line stays. The owner sells through a demo to owners of the firm, and the web fix that hides the margin card from a MEDEWERKER is in progress (session marge-medewerker).
- **Risk:** until that fix merges, the web app does not yet hold the line. Re-check before the site goes live.
- **Decided by:** owner (2026-12-13)
- **Status:** Active

### D-016 · Footer: Dutch endorsement and an "examples" note · 2026-12-13
- **Decision:** "Ambacto is gemaakt door Officina Studios, een techstudio in België." and "Documenten en cijfers op deze pagina zijn voorbeelden." replace the English line and the photo line of mockup ft1 (the page has no photos).
- **Decided by:** owner (2026-12-13, recommended option)
- **Status:** Active

### D-015 · Margin is "per werkbon" everywhere · 2026-12-13
- **Decision:** Nav "Marge per werkbon", hero "Zie bij elke werkbon wat je eraan verdiend hebt." and "Zo zie je per werkbon je marge", marge heading "Per werkbon zie je wat er overblijft", hero card "Marge op deze werkbon". The problem text ("Per werf optellen doet niemand") keeps "werf": it describes the visitor's problem, not a feature.
- **Why:** the app computes margin per werkbon (BLUEPRINT C07); there is no roll-up per werf or project yet. Tradespeople know the word werkbon. The owner asked the team to pick the best wording and use it everywhere; the marketing lens chose "per werkbon" (true today, familiar, also covers one werf with one werkbon).
- **Options considered:** "per werf" (mockup; promises a roll-up that does not exist), "per werf (per werkbon)" (reads as fine print), "per job" (anglicism).
- **Decided by:** owner delegated to the team (2026-12-13); marketing lens verdict
- **Status:** Active

### D-001 · Beta leads never go to the app's database · 2026-12-09
- **Decision:** The site holds no key of the app's Supabase project (`grvwdtlyjiildjhvxpye`, financial data). Until the owner takes Supabase Pro, beta leads arrive by mail only (Resend). After that they go to a separate leads project, through `LEADS_SUPABASE_URL` and `LEADS_SUPABASE_SECRET_KEY`. The old `SUPABASE_*` names are ignored in code.
- **Why:** The 2026-12-08 Opus review blocked a marketing site holding the master key of the invoice database. Both free Supabase slots are taken (Femmie, the Ambacto app). A temporary third vendor would mean two privacy-text changes and one more processor.
- **Options considered:** mail only until Pro (chosen; EUR 0, no new vendor, no status column); Neon free via the Vercel Marketplace (EUR 0, new subprocessor, removed again at Pro); Supabase Pro now (USD 25/month, planned for the first signed customer); Edge Function in the app project (leads stay in the financial DB, rejected).
- **Applies to:** `/api/beta`, privacy text, Vercel project `faktuurt-marketing`
- **Decided by:** owner (2026-12-09: revoke today, store "tijdelijk via iets anders tot ik Supabase Pro neem", drop the 2 old rows and the `marketing` schema after the test)
- **Status:** Active
