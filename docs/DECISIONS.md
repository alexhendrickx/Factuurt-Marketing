# Decisions

> Living. Every product and engineering decision the owner made or confirmed for the marketing site, newest first. Read this before asking a question: what is decided here is not asked again. Change a decision by adding a new entry that supersedes the old one; never edit history.

## Log

<!-- newest first -->

### D-031 · A demo request reaches his phone through the mail that already arrives · 2027-01-01
- **Decision:** the notice is the mail notice on his phone, with a mail rule for "Nieuwe demo-aanvraag". The subject and the first 200 characters of the mail no longer name the person, the firm, the number or the address, because a locked phone shows them. The route tries the mail three times with one key per content, so a retry or a second tap gives one mail. If it still fails, the visitor reads that nothing was sent, the fields stay filled and the mail link carries what was typed.
- **Why:** company D-288 (point e1): the few requests we get must not wait. This way needs no new vendor, account, key or processor in the privacy text.
- **Options considered:** a rule on the phone for the existing mail (chosen); a push from the Ambacto app (needs a new door between site and app and a shared key); a separate push service (new vendor and account).
- **Limits:** when Resend stays down there is no copy on our side; that waits for the separate leads project of D-001. The limit of 5 requests per 10 minutes per address lives in the memory of one server instance. "We bellen je binnen 2 werkdagen" (D-018) stays; an answer within the hour is not promised.
- **Applies to:** `src/lib/leadMail.ts`, `src/lib/demoMailto.ts`, `src/app/api/demo/route.ts`, `src/components/ui/DemoForm.tsx`, `src/content/demo.ts`
- **Decided by:** working assumption of the build session within D-288; the owner confirms it with his yes to go online
- **Status:** Active

### D-030 · The site runs on ambacto.be only; the old addresses send people on · 2026-12-28
- **Decision:** `factuurt-marketing.vercel.app` and `faktuurt-marketing.vercel.app` answer every path with a permanent redirect (308) to the same path on `https://ambacto.be`. Preview addresses keep working. The package name becomes `ambacto-site`.
- **Why:** owner, 2026-12-28: "alles moet op ambacto.be runnen he, die factuurt etc, da ga en moet weg". A stranger had found the site on the old address.
- **Options considered:** redirect in `next.config.ts` (chosen: versioned, tested, visible in review); a redirect in the Vercel domain settings (no test, no history); removing the old addresses (breaks existing links, and someone else can claim the name).
- **Applies to:** `next.config.ts`, `package.json`, `.env.example`
- **Decided by:** owner (the goal); the method is a working assumption of the build session
- **Status:** Active. The app's old address follows its own plan: phones in use still call it.

### D-029 · The site icon is the app's green tile · 2026-12-24
- **Decision:** the drawn letter in `src/app/icon.tsx` goes. The site uses `favicon.ico`, `icon.png` and `apple-icon.png` with the same green tile with the A as the app (company D-200). Replaces the favicon part of D-004.
- **Why:** one icon for app, web app and site.
- **Options considered:** image files made from the app's SVG by `scripts/make-icons.mjs` in the web repo (chosen); keep drawing a letter in code (a second drawing that drifts away).
- **Applies to:** `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`
- **Decided by:** owner (company D-200, 2026-12-24); the file format is a working assumption of the build session
- **Status:** Active. No trademark check on the logo has been done yet.

### D-028 · "Telefoontje van Ambacto" as a channel option · 2026-12-24
- **Decision:** the channel question of D-026 gets the option "Telefoontje van Ambacto" (code `telefoontje`), above "Anders". It reaches the lead mail and the leads SQL like the other options.
- **Why:** calls start on 2026-12-28; a person who was called could only pick "Anders".
- **Options considered:** add the option (chosen); leave it to "Anders".
- **Applies to:** `src/content/demo.ts`, `supabase/marketing-leads.sql`
- **Decided by:** owner, 2026-12-24 (coordinator task, site-telefoontje)
- **Status:** Active

### D-027 · Phone page ceiling 4,100 px · 2026-12-23
- **Decision:** the phone page (375 px) may be at most 4,100 px (was 4,000 px in D-022). The e2e "phone page" test checks 4,100.
- **Why:** the channel question of D-026 adds about 100 px; the page measured 4,031 px with it.
- **Options considered:** raise to 4,100 px (chosen); the question without a label on a phone (saves ~30 px, less clear and less accessible); the question only on desktop (misses the phone visitors from TikTok and Instagram).

### D-026 · Demo form asks "Hoe hoorde je van ons?" · 2026-12-23
- **Decision:** the demo form gets one optional native select under "Hoeveel mensen op de werf?", styled like the other fields. Options: YouTube, TikTok, Instagram, LinkedIn, Google, Via iemand die ik ken, Anders (codes `youtube`, `tiktok`, `instagram`, `linkedin`, `google`, `kennis`, `anders`). The route accepts only these codes: any other value is stored and mailed as `anders`. The lead mail shows it on the line "Gehoord:", next to the UTM line "Bron:"; the leads SQL (`supabase/marketing-leads.sql`) has a `bron` column and `p_bron` parameter for when the leads project exists (D-001).
- **Why:** videos now go out through Buffer (YouTube, TikTok, LinkedIn) and by hand on Instagram; UTM tags only show the channel when someone clicks a tagged link, not when they search for us later or hear about us from someone.
- **Options considered:** the seven options (chosen); plus "Beurs of event"; plus "Groothandel".

### D-025 · Vakflow's selling lines go in a follow-up PR · 2026-12-19
- **Decision:** the D2 desktop PR ships with today's lines. Vakflow's lines (headline A "Je hele ploeg mee, zonder prijs per man.", the price table from PRICING-MODEL.md, line 4a as corrected) follow in a separate PR after D2 merges: mockup of the price block first, a finance check, UTM measurement. Replacing the current headline is part of that PR.
- **Why:** headline A changes the phone page too and the price block is new UI; D2 kept 375 px unchanged.
- **Options considered:** follow-up PR after merge (chosen); in the D2 PR; headline B in a follow-up PR.
- **Applies to:** `src/content/boodschap.ts` (one place to swap), the follow-up PR
- **Decided by:** owner, 2026-12-19
- **Status:** Active (follow-up open)

### D-024 · Amounts for the ploeg: "only when you switch it on" · 2026-12-19
- **Decision:** the site never says employees see no cost or margin. The marge line becomes "Marge en kostprijs zie jij. Je ploeg alleen als jij het aanzet." and the ploeg point "Medewerkers zien de werkbonnen die jij toewijst. Bedragen alleen als jij het aanzet." The desktop roles table says the same. This rewords the D-017 line.
- **Why:** web #76 (C42): employees of existing firms see amounts until the baas switches them off; new firms start with it off. The old line was false for existing firms.
- **Options considered:** reword now, in the D2 PR (chosen); reword with vakflow's lines in the follow-up PR; keep the line.
- **Applies to:** `src/content/marge.ts`, `src/content/ploeg.ts`, `src/content/boodschap.ts`, guard in `src/content/__tests__/boodschap.test.ts`
- **Decided by:** owner, 2026-12-19 (question round of ambacto:site-d2)
- **Status:** Active

### D-023 · Desktop follows D2 "Product voorop"; the message waits on research · 2026-12-19
- **Decision:** from 1024 px up, the home follows the direction of `docs/mockups/desktop/d2-product.html`: a green centred hero with the app screens and the margin card, steps that change the screen while scrolling, and a "Wie ziet wat" table. Mobile stays as built in #16 (D-021). Each format gets its own layout at enterprise quality. The offerte > werkbon > factuur flow becomes a supporting part ("what you get with it"), not the main pitch. The page's selling message is not settled: it waits on research into what makes a firm of 2 to 10 people leave its current platform (owner's ask, sent to the coordinator as `requests/20261219-145732-site-desktop.md`). Hero line and the D-017 line stay until then.
- **Why:** owner, 2026-12-19: "voor desktop de tweede eigenlijk beter", "beide perfect voor hun formaat", "het deel van de offerte werkbon factuur flow moet een deel zijn da je erbij krijgt ma we moeten meer verkopen".
- **Options considered:** D1 Vertrouwen (recommended by the team and the marketing lens), D2 Product voorop (chosen), D3 Rustig. Comparison: https://claude.ai/artifact/6XzzbgEMkTvarABLEGHzpj
- **Open for the build:** the selling message from the research; the D1 fact strip and "Zo start je" are candidates to carry into D2 (lens: they answer the owner's doubts before the form). "Kostprijs en marge" for an employee reads "Alleen als jij het toelaat" (C27, web PR #76), never "Nooit".
- **Decided by:** owner (2026-12-19, site-desktop session)
- **Status:** Active. Supersedes the desktop part of D-022 ("A overal"); its mobile part and the Bas moments stay.

### D-022 · Variant A at every width; Bas calmer, at two moments · 2026-12-19
- **Decision:** variant A (D-021) is the page at every width. From 768 px the text sits left and the phone right; the old sections (Proof, Probleem, Werf, Start) and the drawn documents are gone. Bas stays, but only at the margin sum and next to the demo form (`BAS_MOMENTS = ['marge', 'demo']`), at every width. On a phone the page is at most 4,000 px (e2e "phone page"); the nav demo button is the sticky button and hides while the hero button or the form is on screen.
- **Why:** owner, 2026-12-19: "A overal"; on Bas: he may stay, but "nu is het wa druk", so better integrated and calmer.
- **Options considered:** A everywhere (chosen); A on phones only with the current desktop page; Bas removed; Bas at four moments (the old b8).
- **Applies to:** `src/app/page.tsx`, `src/components/sections/`, `src/components/ui/AppGsm.tsx`, `src/components/bas/`, `e2e/page.spec.ts`
- **Decided by:** owner (2026-12-19, site-bouw session)
- **Status:** Active. Supersedes the four Bas moments of D-012 and the 9,000 px ceiling of D-019.

### D-021 · Mobile-first home: variant A · 2026-12-18
- **Decision:** the mobile redesign follows `docs/mockups/mobiel-a.html`. The first screen has the headline and one demo button, with the real app screen "Werkbon afgerond" (€ 234,50, 33 %) in a phone below them. The rest of the page has 6 sections and is about 3,700 px at 375 px: steps as swipeable real app screens, the margin sum, baas and ploeg, FAQ, demo, footer. The images are real app screens (made-up customer Jan Peeters), replacing the drawn documents on phone widths.
- **Why:** owner, 2026-12-18: the live page "does not look good on a phone". He wants it simple and visual, with real app screens. Recommended by the marketing lens.
- **Options considered:** A, text first (chosen); B, green with the screen first; the live page (8,935 px, no images).
- **Open for the build:** a sticky demo button after the hero (marketing lens); how the screens enter the image pipeline (`public/screenshots/` is a pipeline output); the 768/1440 layout.
- **Decided by:** owner (2026-12-18, site-mobiel session)
- **Status:** Active (build is a separate task)

### D-020 · The redesign goes live before the margin gate; Vercel Web Analytics on, without a cookie banner · 2026-12-18
- **Decision:** (1) Merge #12 and #13 to `main` now, before web PR #127 (F2) is merged and retested. This supersedes the go-live condition in D-019 (1); the hero line stays. (2) Vercel Web Analytics is on for ambacto.be through `@vercel/analytics`. Only the path and valid `utm_*` values are sent (`src/lib/analyticsUrl.ts`). The privacy text names the count, its basis (legitimate interest) and Vercel as processor.
- **Why:** owner: "doe maar nu al live, dat maakt niet super veel uit, we blijven het veranderen." Marketing runs and the weekly report (growth `docs/UTM.md`) needs site visits per post.
- **Cookie banner:** none. Vercel Web Analytics sets no cookie and stores nothing on the device, so the ePrivacy consent rule for cookies does not apply; the GDPR information duty is met by the privacy text. If a cookie or another tracker is ever added, a consent banner comes first.
- **Open legal item:** the footer and the privacy page still lack the company number and address (`src/content/footer.ts`, `src/content/legal.ts`). The owner fills them.
- **Decided by:** owner (2026-12-18, question round of the site-marketing session)
- **Status:** Active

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

### D-014 · "Waar het geld weglekt": the € 302 leak card · 2026-12-13
- **Decision:** the problem block keeps its copy (H2, lead, three rows) and replaces the stock photo and app screenshot with one paper-style card from the example werf: "Weggelekt op deze werf", +5 u arbeid − € 190, +€ 112 materiaal − € 112, "€ 302 minder marge dan gepland" (mockup l4). Amber appears only as a line, never as text colour. The planned and actual margins stay in the marge section.
- **Why:** the old block used other names and numbers (Marie Claeys, € 3.092) and fell out of the paper style. The leak uses the product's own C09 numbers and leads into "Hoe het werkt" (marketing and the blind review both ranked it first).
- **Options considered:** l4 (chosen); l5, loose papers with a hand note; l1 as it was.
- **Applies to:** the problem section of the redesign
- **Decided by:** owner
- **Status:** Active

### D-013 · Second character Tom: not on the site yet · 2026-12-13
- **Decision:** Tom, the technicus named on the example werkbon (the same Bas figure with a grey shirt and no helmet), is not introduced on the site for now. The rest of the site gets built first. He can come later, first as the werknemer in the videos, after a line in growth MASCOT.md.
- **Why:** owner: "introduceer hem nog niet direct, bouw eerst goed verder met de rest". Marketing: on the site he pulls attention from the demo, and the customer's shirt in the videos is the blue he first had.
- **Options considered:** later, videos first (chosen); on the site now (mockup b6); no second character.
- **Applies to:** the site redesign, growth MASCOT.md
- **Decided by:** owner
- **Status:** Active (revisit after the build)

### D-012 · Bas moves through the page, in four calm moments · 2026-12-13
- **Decision:** Bas walks along with the werf (owner: b5 "is voor nu top"). The places were left to the team, on the condition that the page stays calm and Bas is easy to find. An Opus design analysis set four moments, at least a full screen apart (mockup b8):
  - **Hero:** he comes out from behind the factuur. On a phone he stands next to the demo button and points at it.
  - **Hoe het werkt:** he pushes the offerte aside and holds out his phone while the customer signs the werkbon.
  - **Marge:** he flies up with the werkbon to the margin card, at most 90 px tall on desktop.
  - **Demo:** he cheers once in a mint circle, like the episode end card.
  
  On a phone only two of them remain, the hero (next to the demo button) and the demo, because the owner found mobile busy. Each moment plays once on entry, ends in a pose that stays visible, and never replays. Reduced motion shows the end poses. There is at most one figure on screen, he never covers text, a number, a field or a button, and he is drawn only with `AMB.bas()` (the growth `Manneke`). Build rule: at most four moments, with at least one screen between them; a new moment must replace one.
- **Why:** the owner could not see Bas in round 5 and wants him moving, at the start and further down. The "op de werf" moment was dropped because it came 790 px after the marge and sat inside the offerte on a phone. Marketing also found it added nothing for demo leads.
- **Options considered:** four moments (chosen); all five (b5); hero and demo only (b7); none (b0).
- **Applies to:** the redesign (a `BasMoment` component), growth MASCOT.md (owner's yes per place, given here for the four places)
- **Decided by:** owner (path and Tom), team (places, delegated by the owner)
- **Status:** Active. If demo requests per visitor drop in the first 14 days, fall back to hero and demo only.

### D-011 · Hero: the real factuur with the margin card beside it, in black and grey ink · 2026-12-12
- **Decision:** the hero is "Factuur met marge" (mockup hr1, hero round 5). The example werf's real factuur sits on a soft green stage, with the offerte and werkbon showing only as edges behind it. The margin (€ 1.360 · 28,0 % of € 4.850) is a separate card that touches only blank paper, never a printed line. The document ink is black and grey. It switches to the brand green once the PDF itself turns green (web finding 11).
- **Why:** this is the w9 real-document style the owner called "top", staged as one focal object. The visual proves the headline above the fold, also on a phone. It is the pattern of FreshBooks and Stripe Invoicing. Black ink keeps the green card the only accent (marketing verdict 2026-12-12).
- **Options considered:** hr1 (chosen); hr3, the offerte on a deep green stage with planned against actual margin (ranked first by the blind reviewer, but busier and an extra claim); hr2, one large factuur cropped by the fold (Mercury pattern, thin on a phone); none. Ink: black and grey (chosen) or the real PDF colours, navy and blue.
- **Applies to:** the hero of the redesign on `feat/site-redesign`. Source `.dispatch/mockup-site-redesign/v3/slots/hero/hr1.html`, spec `v3/DESIGN-R5.md`, paper `v3/r5/paper-block.html`.
- **Rules for the build:** only labels from `offertePdf.ts`, `werkbonPdf.ts` and `pdf-generator.ts`; only 21 % lines and a private customer; paper text ≥ 14 px on a phone; the margin never printed on a document; one "Voorbeeld" label. Swap the drawing for a real render once web PDF findings 1, 2, 8 and 9 are fixed.
- **Decided by:** owner (picker v6 question round, 2026-12-12)
- **Status:** Active. Supersedes the open hero question of D-010 (no photo of a person still holds).

### D-010 · Hero without a photo of a person; Bas lives in the page · 2026-12-12
- **Decision:** the owner's round-3 picks hold. The hero shows no photo of a person: it is picked from the product-scene directions (h1 Productscène, h1e Rustig groot, h1d Telefoon en papier, or a combo of them) in the round-4 picker. Bas appears as a small drawn figure inside the page (inline SVG, no background), not as an episode strip. The photo hero of D-006 lapses; the rest of direction G (margin sum on a green band, job report card, section order) stays.
- **Why:** owner pick in the update round of 2026-12-12, after round 3 of the v3 picker (https://claude.ai/artifact/NsBwXKZFs7ZaBRFBChoGVt).
- **Options considered:** photo hero with a green gradient (D-006, lapsed); product scene without a person (chosen); Bas as an episode strip (dropped as default).
- **Applies to:** the site redesign hero and the `bas` placements
- **Decided by:** owner
- **Status:** Active (supersedes the photo hero of D-006; the exact hero variant is picked in round 4)

### D-009 · Ask Electricity4u before naming them · 2026-12-12
- **Decision:** prepare a short ask for Electricity4u: may ambacto.be say they test Ambacto, company name only, revocable at any time. The owner sends it. Until they say yes, the site shows no customer names, logos, quotes or ratings.
- **Why:** no proof may be invented; one named Belgian firm is the strongest trust signal available (design review, sales lens).
- **Options considered:** prepare the ask (chosen); no names yet.
- **Applies to:** the redesign proof strip
- **Decided by:** owner
- **Status:** Active

### D-008 · No price on the site yet · 2026-12-12
- **Decision:** the site names no price. The FAQ says the price is discussed in the demo call.
- **Why:** D-038 (1% of monthly gross profit, minimum EUR 39) needs explaining, and Ambacto's own billing (ledger C16) is not built.
- **Options considered:** price in the call (chosen); show D-038 exactly.
- **Applies to:** FAQ, any pricing section
- **Decided by:** owner
- **Status:** Active

### D-007 · Main CTA is a demo request, in one form · 2026-12-12
- **Decision:** the main CTA is "Vraag een demo aan". One form replaces BetaSignup and Contact: naam, bedrijf, gsm, e-mail, number of people on site, consent. A small link serves accountants. The promise "we bellen je binnen 2 werkdagen" stays only if the owner or his brother can keep it. This settles D-003.
- **Why:** open sign-up is not safe yet; a demo call moves a lead to a test company fastest (sales and marketing lenses).
- **Options considered:** demo with one form (chosen); waiting list with one form; keep both forms.
- **Applies to:** Hero, StickyTopbar, MobileBottomCta, BetaSignup, Contact, `/api/beta`, `/api/contact`
- **Decided by:** owner
- **Status:** Active (supersedes D-003)

### D-006 · Redesign direction G, "Werf & cijfers" · 2026-12-12
- **Decision:** the new home follows direction G of https://claude.ai/artifact/RDRvnaGowZackbC5Th7TAW: a site photo with a green gradient, a job-report card, the margin written out as a sum on a green band, and photo-and-text sections. The owner also liked the hero touches of A (margin card on the photo), F (crew photos) and B (job report on paper); the hero variant is picked from G-A, G-F and G-B. The layout must hold on every desktop width, large screens included.
- **Why:** owner pick after seven directions, two design rounds and an Opus design review.
- **Options considered:** A Kantoor, B Werfrapport, C Werfbeeld, D Cijfers, E Nacht, F Ploeg, G Werf & cijfers (chosen).
- **Applies to:** the site redesign
- **Decided by:** owner
- **Status:** Active (hero variant open)

### D-005 · Redesign direction from the owner · 2026-12-12
- **Decision:** the site redesign aims at a more mature, enterprise-level look. Content and photos must be easy to replace often, without code work per change. The marketing shows less raw app UI up front and works more on the buyer's side (what it does for the firm), not a tour of screens.
- **Why:** owner answer in the colour round of 2026-12-12 ("design herbekeken volgend enterprise", "inhoud foto's constant vernieuwd", "niet te veel tonen direct van in de app").
- **Options considered:** none yet; this is direction for the question round of `products/faktuurt/.dispatch/brief-2026-12-09-site-redesign.md`.
- **Applies to:** the site redesign, `src/content/`, `public/screenshots/`, the image pipeline
- **Decided by:** owner
- **Status:** Active (input for the redesign round; D-003 stays open until that round)

### D-004 · Green brand colour approved, with its details · 2026-12-12
- **Decision:** build the green version of mockup https://claude.ai/artifact/9P9RD6GfvzQ559v5hXFfcD. `primary` #1a4731, `primary-hover` #15392a, `cta-block` = app `primary`, `cta-block-ink` = app `primary-dim` #e8f4ed, `ink` = app `text` #1a1f1c, `surface-alt` = app `bg` #f5f6f5. `ink-muted` stays the site's #4b5563 (the app's #6b7570 is 4.40:1 on `bg`, fails AA). Inline links stay green and underlined. The favicon becomes a green "A" (was "F", the old name) and the OG image turns green in the same PR; both read their colours from one TS mirror of the tokens.
- **Why:** one brand across site, app and store screenshots (D-002), while keeping WCAG AA. Marketing lens: GO WITH CHANGES (green CTA pops less than blue but reads at 10.56:1).
- **Options considered:** grey A site #4b5563 (chosen) / B app #6b7570; links A green underlined (chosen) / B black underlined; favicon A green "A" (chosen) / B keep "F" until the logo exists.
- **Applies to:** `src/styles/tokens.css`, `src/app/icon.tsx`, `src/app/opengraph-image.tsx`
- **Decided by:** owner (confirms D-002 and D-003 again on 2026-12-12)
- **Status:** Active. Colour only: no copy, layout or CTA change in that PR.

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
