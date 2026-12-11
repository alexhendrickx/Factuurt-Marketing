# Decisions

> Living. Every product and engineering decision the owner made or confirmed for the marketing site, newest first. Read this before asking a question: what is decided here is not asked again. Change a decision by adding a new entry that supersedes the old one; never edit history.

## Log

<!-- newest first -->

### D-003 · Two forms on one page: decided in the redesign question round · 2026-12-11
- **Decision:** whether BetaSignup and Contact stay two forms, become one, or follow the main CTA is not decided now. It goes into the single question round of the site redesign brief, after the marketing lens verdict.
- **Why:** it depends on the main CTA, which that round settles (inventory question Q2).
- **Options considered:** decide in the redesign round (chosen); one form that follows the main CTA; keep both.
- **Applies to:** `BetaSignup`, `Contact`, the site redesign
- **Decided by:** owner
- **Status:** Active (open until the round)

### D-002 · Site brand colour: green like the app · 2026-12-11
- **Decision:** the site moves to the mobile green set (`primary`, `text`, `muted`, `bg`) in the redesign. The blue cta-block goes.
- **Why:** site, app and store screenshots show one brand (inventory question Q1, option A).
- **Options considered:** A, mobile green (chosen); B, keep blue; C, green for brand surfaces and blue for links.
- **Applies to:** site tokens, `icon.tsx`, `opengraph-image.tsx`, the redesign
- **Decided by:** owner
- **Status:** Active. Mockup first, per the redesign brief.

### D-001 · Beta leads never go to the app's database · 2026-12-09
- **Decision:** The site holds no key of the app's Supabase project (`grvwdtlyjiildjhvxpye`, financial data). Until the owner takes Supabase Pro, beta leads arrive by mail only (Resend). After that they go to a separate leads project, through `LEADS_SUPABASE_URL` and `LEADS_SUPABASE_SECRET_KEY`. The old `SUPABASE_*` names are ignored in code.
- **Why:** The 2026-12-08 Opus review blocked a marketing site holding the master key of the invoice database. Both free Supabase slots are taken (Femmie, the Ambacto app). A temporary third vendor would mean two privacy-text changes and one more processor.
- **Options considered:** mail only until Pro (chosen; EUR 0, no new vendor, no status column); Neon free via the Vercel Marketplace (EUR 0, new subprocessor, removed again at Pro); Supabase Pro now (USD 25/month, planned for the first signed customer); Edge Function in the app project (leads stay in the financial DB, rejected).
- **Applies to:** `/api/beta`, privacy text, Vercel project `faktuurt-marketing`
- **Decided by:** owner (2026-12-09: revoke today, store "tijdelijk via iets anders tot ik Supabase Pro neem", drop the 2 old rows and the `marketing` schema after the test)
- **Status:** Active
