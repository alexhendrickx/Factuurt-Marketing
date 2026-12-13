// Every component card: guidelines (README.md) and a static preview (preview.html).
// state: Live | Samenvoegen | Nieuw | Weg. src: where it lives in the site repo.
// Previews are hand-drawn HTML from the token values (bundle.css), not the real components.
const cap = (t) => `<div class="amb-cap">${t}</div>`
const C = []
const add = (o) => C.push(o)

const sheet = (kind, rows, tot, extra = '', keep = '') => `<div class="amb-sheet ${extra}"><div class="top"><div><b>Janssens Installaties BV</b><small>Industrieweg 4, 9000 Gent</small></div><div class="kind">${kind}<br><span class="stamp">Voorbeeld</span></div></div>${rows.map(([a, b]) => `<div class="r"><span>${a}</span><span>${b}</span></div>`).join('')}${tot}${keep}</div>`
const tot = (a, b) => `<div class="tot"><span>${a}</span><span>${b}</span></div>`

// ---------------- Documenten ----------------
add({ name: 'Document', group: 'Documenten', state: 'Live', src: 'src/components/ui/Document.tsx (+ Document.css)', height: 520,
  summary: 'Het papieren vel van de voorbeeldwerf: een offerte, werkbon of factuur, in zwart en grijs.',
  body: `Gebruik \`<Document kind="offerte | werkbon | factuur" />\` overal waar de site een document toont. 6 plekken: Hero (3 vellen), Hoe (3 vellen, met crop) en Werf (offerte).

| Prop | Waarde | Effect |
|---|---|---|
| \`kind\` | offerte, werkbon, factuur | Welke inhoud van de voorbeeldwerf (\`content/voorbeeldWerf.ts\`) |
| \`compact\` | boolean, alleen offerte | Korte afzenderkop en geen opmerkingenregel |
| \`crop\` | \`{ phone?, tablet? }\` met \`height\` en \`fade\` | Het vel stopt op \`height\` px en vervaagt vanaf \`fade\` % |

Regels:
- Telefoon-crop = \`max-height\` plus fade. De sectie zet de crop (zie \`CROP\` in \`Hoe.tsx\`), het vel zelf kent geen breekpunt.
- Het eindtotaal blijft zichtbaar in een band (\`d-keep\`, "Totaal incl. btw") onder de fade. Een werkbon heeft die band niet: hij eindigt direct onder zijn urentotaal.
- Inkt is zwart en grijs (\`paper-ink\`, \`paper-ink-2\`, D-011), nooit groen of blauw. Rand \`paper-rule\`, schaduw \`shadow-paper\`.
- Cijfers met \`tabular-nums\`. Alle tekst komt uit \`content/\`, niet uit het component.
- \`aria-hidden\` bij de sectie die het vel toont: het is een voorbeeld, geen inhoud voor een schermlezer.`,
  html: `${cap('offerte · volledig')}${sheet('Offerte', [['Stopcontact dubbel', '€ 120,00'], ['Verlichting woonkamer', '€ 340,00'], ['Verdeelkast vernieuwen', '€ 1.250,00']], tot('Totaal incl. btw', '€ 2.077,10'))}
${cap('telefoon-crop · max-height + fade, totaalband blijft')}${sheet('Factuur', [['Stopcontact dubbel', '€ 120,00'], ['Verlichting woonkamer', '€ 340,00'], ['Verdeelkast vernieuwen', '€ 1.250,00'], ['Kabels en buizen', '€ 410,00']], '', 'crop', '<div class="keep"><span>Totaal incl. btw</span><span>€ 2.077,10</span></div>')}` })

add({ name: 'MargeKaart', group: 'Documenten', state: 'Live', src: 'src/components/ui/MargeKaart.tsx, MargeStage.tsx, HeroStage.tsx (+ MargeKaart.css)', height: 560,
  summary: 'De marge op de voorbeeldwerf: een kleine kaart naast de Hero-factuur, en de volledige som met planbalk.',
  body: `Eén component, prop \`variant\`:

| variant | Waar | Inhoud |
|---|---|---|
| \`hero\` | Hero, naast de factuur | Titel, de marge in euro (telt op), "% van gefactureerd", badge "Voorbeeld" |
| \`som\` | Sectie Marge | Rekenblad (gefactureerd min arbeid min materiaal), groene band met de marge en het percentage, planbalk met legenda en nota |

- Cijfers komen uit \`voorbeeldWerf.marge\`; de server-HTML heeft al de eindcijfers, \`data-count\` laat ze optellen.
- Beweging: \`HeroStage\` laat het vel stijgen en 700 ms later de kaart. \`MargeStage\` start de som bij 30 % in beeld (cijfers na 1,05 s, Bas na 2,4 s). Eén keer. Met minder beweging staat alles meteen op de eindwaarde.
- De groene band gebruikt \`on-green\`, \`on-green-2\` en \`on-green-line\`. De balk gebruikt \`marge-kosten\`, \`marge-meer\` en \`primary\`. Geen eigen hex.
- Anker voor Bas: \`mk-bas\` met \`data-bas-anchor="marge"\`, nooit over een bedrag.
- Samenvoegen met de Hero-kaart? Nee: het is dezelfde component (\`variant="hero"\`), geen kopie.`,
  html: `${cap('variant="hero"')}<div class="amb-mkh"><div class="h"><span>Marge op deze werf</span><span class="amb-tag">Voorbeeld</span></div><p class="v">€ 3.158</p><p class="p">28,0 % van € 11.270 gefactureerd</p></div>
${cap('variant="som"')}<div class="amb-mks"><div class="led"><div><span>Gefactureerd (excl. btw)</span><b>€ 11.270</b></div><div><span>− Arbeid</span><b>€ 5.800</b></div><div><span>− Materiaal (aankoop)</span><b>€ 2.312</b></div></div><div class="strip"><small>Marge</small><b>€ 3.158 <i>28,0 %</i></b></div><div class="plan"><div class="amb-track"><span class="k"></span><span class="m"></span><span class="g"></span></div><ul class="amb-key"><li><i style="background:var(--marge-kosten)"></i>Kosten</li><li><i style="background:var(--marge-meer)"></i>Meer kosten</li><li><i style="background:var(--primary)"></i>Marge</li></ul></div></div>` })

add({ name: 'LekKaart', group: 'Documenten', state: 'Samenvoegen', src: 'src/components/ui/LekKaart.tsx (+ LekKaart.css)', height: 380,
  summary: 'Kaart in sectie Probleem met het geld dat op de voorbeeldwerf wegliep.',
  body: `Rijen schuiven één keer binnen als de kaart in beeld komt (\`is-played\`). Rood voor wat weglekt (\`status-rood-fg\`), groot totaal onderaan.

**Samenvoegen-kandidaat:** LekKaart, Document en MargeKaart zijn drie witte "papieren" kaarten met elk eigen rand, radius en schaduw (\`shadow-float\` tegenover \`shadow-paper\` tegenover \`shadow\`). Wat ze delen is het vlak: \`surface\`, rand, radius, tabular-nums. De inhoud verschilt (rijen met een betekenis), dus samenvoegen kan alleen op het **vlak**, niet op het component. Voorstel: één gedeelde \`amb-card\`-basisklasse, zie \`sections/plan.md\` stap 1.

- Alle teksten uit \`content/probleem.ts\` (\`LekKaartContent\`).
- Bedragen met niet-brekende spaties (\`− € 120\`).`,
  html: `<div class="amb-lek"><div class="top"><b>Voorbeeld</b>Badkamer Maes</div><span class="lbl">Weggelekt op deze werf</span><div class="row"><span>Extra uren niet gefactureerd</span><span>− € 480</span></div><div class="row"><span>Materiaal niet doorgerekend</span><span>− € 260</span></div><div class="row"><span>Offerte te laag</span><span>− € 310</span></div><span class="big">€ 1.050</span></div>` })

// ---------------- Figuur ----------------
add({ name: 'BasMoment', group: 'Figuur', state: 'Nieuw', src: 'src/components/bas/ (BasRoute.tsx, bas.ts, moments.ts, Bas.css; in build); ankers: data-bas-anchor in Hero, Hoe, MargeKaart, Werf, Demo, StartSteps', height: 300,
  summary: 'Bas, de baas in groene overall, die op vier plekken door de pagina loopt en één korte beweging maakt.',
  body: `Stand: in build (mockup b8, \`.dispatch/mockup-site-redesign/v4-mobiel/DESIGN-R6.md\`). Dit kaartje beschrijft de afspraken; de code staat in \`src/components/bas/\` zodra die is gemerged.

- **Wie:** Bas, de baas, met helm en overall in \`primary\`. Op \`primary\` zelf staat hij nooit direct: op wit of in de mint cirkel (\`primary-dim\`).
- **Waar (b8, D-012):** hoogstens vier momenten, minstens een scherm uit elkaar: Hero, Hoe, Marge, Demo. Elk moment speelt één keer bij binnenkomen en eindigt in een pose die blijft staan. Terug scrollen speelt niets opnieuw.
- **Anker:** een lege laag \`data-bas-anchor="…"\` in de sectie (\`r6-hero\`, \`r6-hoe\`, \`marge\`, \`r6-demo\`; \`r6-werf\` en \`start\` staan er al). Het component schrijft niets in de sectie zelf.
- **Maat:** hoogstens 72 px op een telefoon, op desktop in de Marge ≤ 90 px met 40 px ruimte na het percentage.
- **Nooit over:** een kop, documentregel, bedrag, veld of knop. Gemeten door \`bas-check\` bij 390, 820, 1180, 1280, 1440, 1920 en 2560 px.
- **Minder beweging:** elke eindpose meteen, geen \`amb-bas-play\`-events.
- **Beweging:** alleen \`transform\` en \`opacity\`, elke beweging ≤ 700 ms. Met minder beweging staat elk moment meteen in de eindpose en komt er geen play-event.
- Tom (technicus) is een tweede figuur in variant b6; niet gekozen.`,
  html: `${cap('4 momenten: hero, hoe, marge, demo')}<div class="amb-row"><div class="amb-circle"><svg class="amb-bas" viewBox="0 0 72 96" aria-hidden="true"><circle cx="36" cy="22" r="14" fill="var(--surface)" stroke="var(--text)" stroke-width="2"/><path d="M20 18a16 12 0 0 1 32 0z" fill="var(--warning)"/><rect x="18" y="38" width="36" height="40" rx="8" fill="var(--primary)"/><rect x="22" y="78" width="10" height="14" fill="var(--primary-hover)"/><rect x="40" y="78" width="10" height="14" fill="var(--primary-hover)"/></svg></div><div class="amb-cap">Eindpose op wit of in de mint cirkel. Schets, geen echte figuur.</div></div>` })

// ---------------- Formulier ----------------
add({ name: 'DemoForm', group: 'Formulier', state: 'Live', src: 'src/components/ui/DemoForm.tsx (+ DemoForm.css)', height: 520,
  summary: 'Het ene formulier om een demo aan te vragen (D-007, mockup d6).',
  body: `Eén formulier, gerenderd in sectie Demo. De sectie bezit de tweedeling, het component bezit de velden.

| Prop \`layout\` | Effect |
|---|---|
| \`pairs\` (standaard) | Twee velden per rij vanaf 1200 px, zoals d6 |
| \`stack\` | Eén kolom op elke breedte |

- Velden: naam, bedrijf, gsm, e-mail, grootte, toestemming en een honeypot (\`website\`). Valideren met \`demoSchema\`, versturen naar \`/api/demo\` (alleen mail, D-001).
- Elk invoerveld minstens \`tap\` (44 px) hoog; rand \`border-strong\`, radius \`radius-sm\`.
- Fout: \`status-rood-bg\` plus \`status-rood-fg\`, één zin die zegt wat te doen, focus naar het eerste foute veld. Geen technische fout.
- Standen: idle, sending, done, failed. De knop zegt wat er gebeurt, nooit "OK".
- Geen "gratis" in een label of knop.`,
  html: `${cap('layout="pairs"')}<div class="amb-form pairs"><div class="f">Naam<span class="in">Jan Janssens</span></div><div class="f">Bedrijf<span class="in">Janssens Installaties</span></div><div class="f bad">Gsm<span class="in">04</span><em>Vul je gsm-nummer in zoals 0470 12 34 56.</em></div><div class="f">E-mail<span class="in">jan@voorbeeld.be</span></div><div class="wide"><span class="amb-btn">Vraag een demo aan</span></div></div>
${cap('layout="stack"')}<div class="amb-form stack"><div class="f">Naam<span class="in">Jan Janssens</span></div><div class="f">E-mail<span class="in">jan@voorbeeld.be</span></div><div><span class="amb-btn">Vraag een demo aan</span></div></div>` })

// ---------------- Secties ----------------
const shell = (name, src, summary, body, slot, green = false) => add({ name, group: 'Secties', state: 'Live', src, height: 210, summary, body,
  html: `<div class="amb-shell${green ? ' green' : ''}"><h4>${name}</h4><p>${summary}</p><div class="slot">${slot}</div></div>` })

shell('Nav', 'src/components/sections/Nav.tsx, NavMenu.tsx', 'Vaste balk bovenaan met merk, ankers en de hoofdknop.', 'Sticky balk (`header.amb-nav`) met logo, ankerlinks en de demo-knop (`amb-btn amb-btn-green`). Wisselknop, scrollschaduw en het verbergen van de demo-knop zitten in `NavMenu` (client).', 'merk · ankers · hoofdknop');
shell('Hero', 'src/components/sections/Hero.tsx (+ ui/HeroStage.tsx)', 'Eerste scherm: kop, lead, hoofdknop en op het getinte vlak de drie Documents plus MargeKaart.', 'Gebruikt `Document` ×3 en `MargeKaart variant="hero"` in `HeroStage` (achtergrond `hero-stage`). Eén `h1`. Bas-anker `r6-hero`.', 'h1 + lead + hoofdknop | HeroStage: Document ×3 + MargeKaart hero', true);
shell('Proof', 'src/components/sections/Proof.tsx', 'Rij van vier korte bewijspunten met een icoon.', 'Vier items uit `content/proof.ts`, iconen als inline SVG op `currentColor`. Geen eigen kleuren.', '4 × icoon + zin');
shell('Probleem', 'src/components/sections/Probleem.tsx', 'Het probleem in rijen, met de LekKaart ernaast.', 'Rijen uit `content/probleem.ts` en `LekKaart`. Op een telefoon staan de rijen boven de kaart.', 'rijen | LekKaart');
shell('Hoe', 'src/components/sections/Hoe.tsx, HoeTracker.tsx', 'Hoe het werkt: drie stappen, elk met een Document.', 'Op desktop een sticky stage met `Document` per stap (`HoeTracker` volgt de stap); op een telefoon elk vel met crop (`CROP` in `Hoe.tsx`). Bas-anker `r6-hoe`.', 'stap 1 offerte · stap 2 werkbon · stap 3 factuur');
shell('Marge', 'src/components/sections/Marge.tsx', 'Sectie met de marge-som.', '`MargeKaart variant="som"` met kop en lead. Bas-anker `marge` zit in de kaart.', 'kop + lead | MargeKaart som');
shell('Werf', 'src/components/sections/Werf.tsx', 'Op de werf: de offerte van de voorbeeldwerf op een telefoon-crop.', '`Document kind="offerte" compact crop={CROP}`. Bas-anker `r6-werf`.', 'tekst | Document offerte compact + crop');
shell('Start', 'src/components/sections/Start.tsx, StartSteps.tsx, StartVisuals.tsx', 'Voor wie en hoe je begint: stappen met een beeld per stap.', 'Stappen uit `content/start.ts`. Stap 3 tekent een eigen offerte op een monitor (`OfferteVisual`): een tweede papieren vel naast `Document`, zie de samenvoegen-kandidaten in `inventaris.md`. 110 px-waarden in `Start.css`, grootste CSS van de site.', 'zin + stappen + beeld per stap');
shell('Faq', 'src/components/sections/Faq.tsx', 'Veelgestelde vragen als uitklaplijst.', 'Native `details`-elementen, geen script. Vragen en antwoorden uit `content/faq.ts`.', 'vraag ▸ antwoord');
shell('Demo', 'src/components/sections/Demo.tsx', 'Slotsectie met het demoformulier op een groen vlak.', 'Groen vlak (`primary`), witte kaart met `DemoForm`. Bas-anker `r6-demo`. Eén sectie, één formulier (D-007).', 'tekst | DemoForm', true);
shell('Footer', 'src/components/sections/Footer.tsx', 'Voet met merk, links en juridische pagina’s.', 'Links en e-mailadres uit `content/`. De endorsement-regel komt uit `content/footer.ts` (`endorsement`).', 'merk · links · juridisch');
shell('LegalPage', 'src/components/ui/LegalPage.tsx', 'Pagina voor privacy en voorwaarden uit `content/legal.ts`.', 'Gebruikt de Tailwind-tokens (`text-display-sm`, `text-ink`). Toon een duidelijke "concept"-melding zolang `isDraft` waar is.', 'kop + genummerde artikels');

export const COMPONENTS = C
