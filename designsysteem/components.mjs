// Every component card: guidelines (README.md) and a static preview (preview.html).
// state: Live | Samenvoegen | Nieuw | Weg. src: where it lives in the site repo.
// Previews are hand-drawn HTML from the token values (bundle.css), not the real components.
const cap = (t) => `<div class="amb-cap">${t}</div>`
const C = []
const add = (o) => C.push(o)

const weg = (name, src, why) => add({ name, group: 'Weg', state: 'Weg', src, height: 120, summary: why, body: `${why}\n\nWeg met variant A (D-021, 2026-12-19). Niet terugbrengen zonder een nieuwe beslissing.`, html: `<div class="amb-shell"><h4>${name}</h4><p>${why}</p></div>` })

// ---------------- App-beeld ----------------
add({ name: 'AppGsm', group: 'App-beeld', state: 'Live', src: 'src/components/ui/AppGsm.tsx (+ AppGsm.css); beelden: scripts/screenshot-manifest.ts CLIPS', height: 460,
  summary: 'Een echt scherm uit de app in een gsm-kader, met het label "Voorbeeld uit de app".',
  body: `Aangepast uit \`WerkbonGsm\` (D-021): dezelfde gsm-rand, nu met een beeld in plaats van een nagetekende werkbon. Eén telefoonkader op de site.

| Prop | Waarden | Effect |
|---|---|---|
| \`shot\` | slug uit \`CLIPS\` | Welk app-scherm (\`werkbon-marge\`, \`offerte-pakketten\`, \`te-doen-factureren\`, \`uurkost-instellen\`). Onbekende slug gooit een fout. |
| \`crop\` | \`heel\`, \`top\` | \`top\` toont alleen het bovenste deel tot \`--gsm-h\`, met open onderkant |
| \`label\` | tekst | Pil onderaan in het scherm; altijd "Voorbeeld uit de app" |
| \`sizes\`, \`priority\` | | Doorgegeven aan \`next/image\`; \`priority\` alleen in de Hero |

- Beelden komen uit growth \`public/clips\` (Maestro-opname met verzonnen data) via \`npm run screenshots:clips\`. Nooit met de hand knippen.
- Rand \`paper-ink\`, schaduw \`shadow-paper\`, label op \`paper-ink\` met \`surface\`-tekst.
- Gebruikt in Hero (1× op telefoon, 3× vanaf 1024 px via \`AppGsmWaaier\`), Hoe (3× rail) en \`StappenScroll\` (4× vanaf 1024 px).`,
  html: `${cap('crop="top" · label')}<div class="amb-gsm"><div class="scr"><div class="ap"><b>Werkbon afgerond</b><small>Je verdiende op deze job</small><strong>€ 234,50</strong><small>33% marge</small></div><span class="lb">Voorbeeld uit de app</span></div></div>` })

add({ name: 'MargeKaart', group: 'App-beeld', state: 'Live', src: 'src/components/ui/MargeKaart.tsx, MargeStage.tsx (+ MargeKaart.css)', height: 380,
  summary: 'De som van de voorbeeldjob: gefactureerd min uren min materiaal, dan de marge in een witte strook.',
  body: `Twee vormen via \`vorm\` (de oude \`variant\`-prop is weg met D-021). Cijfers uit \`content/voorbeeldJob.ts\`, gelijk aan het app-scherm \`werkbon-marge\` (€ 234,50, 33 %).

- Drie rijen (\`Gefactureerd\`, \`Uren\`, \`Materiaal\`), dan de strook met \`Marge\`, het bedrag (telt op) en het percentage.
- \`MargeStage\` start de som bij 30 % in beeld. Met minder beweging staat alles meteen op de eindwaarde.
- Bas-anker \`mk-bas\` met \`data-bas-anchor="marge"\`, nooit over een bedrag.
- Kleuren: \`on-green\`, \`on-green-line\`, \`surface\`, \`primary\`. Geen eigen hex.

| Prop \`vorm\` | Effect |
|---|---|
| \`som\` (standaard) | De volledige som in sectie Marge, met telling en Bas-anker |
| \`kort\` | Witte kaart naast de gsm-waaier in de desktop-Hero (D-023): gefactureerd, uren en materiaal samen, marge met procent-pil. Statisch: geen Bas, geen telling |`,
  html: `<div class="amb-mks"><div class="led"><div><span>Gefactureerd (excl. btw)</span><b>€ 708,50</b></div><div><span>− Uren (4,5 u × € 88)</span><b>€ 396,00</b></div><div><span>− Materiaal</span><b>€ 78,00</b></div></div><div class="strip"><small>Marge</small><b>€ 234,50</b> <i>33 %</i></div></div>` })

add({ name: 'AppGsmWaaier', group: 'App-beeld', state: 'Nieuw', src: 'src/components/ui/AppGsmWaaier.tsx (+ AppGsmWaaier.css)', height: 300,
  summary: 'Desktop-Hero (D-023): drie AppGsm in een waaier, het middelste recht, de twee zijkanten licht gekanteld, met een kaart als kind.',
  body: `Nieuw omdat \`AppGsm\` één kader is en de waaier de schikking van drie kaders plus een kaart bezit. Geen eigen gsm-rand: elke telefoon is een gewone \`AppGsm\`.

| Prop | Effect |
|---|---|
| \`midden\` | Props van de middelste \`AppGsm\` (staat eerst in de DOM, ook op telefoon zichtbaar) |
| \`links\`, \`rechts\` | Slugs van de zijtelefoons, alleen vanaf 1024 px (\`amb-dt\`, \`aria-hidden\`) |
| \`children\` | Een kaart die rechtsboven zweeft, nu \`MargeKaart vorm="kort"\` |

- Onder 1024 px is het een gewone \`AppGsm\`: mobiel blijft pixel-gelijk aan variant A.
- Kanteling ±6°, zijkanten 48 px lager. Breedtes 290/250 px, vanaf 1280 px 300/270 px.
- Beelden van de zijkanten: \`sizes="260px"\`, lazy.`,
  html: `${cap('midden recht · zijkanten ±6°')}<div class="amb-row" style="align-items:flex-end;gap:8px"><div class="amb-gsm" style="transform:rotate(-6deg) scale(.8)"><div class="scr"><div class="ap"><b>Offerte</b></div></div></div><div class="amb-gsm"><div class="scr"><div class="ap"><b>Werkbon afgerond</b><strong>€ 234,50</strong></div></div></div><div class="amb-gsm" style="transform:rotate(6deg) scale(.8)"><div class="scr"><div class="ap"><b>Factuur versturen?</b></div></div></div></div>` })

add({ name: 'StappenScroll', group: 'App-beeld', state: 'Nieuw', src: 'src/components/ui/StappenScroll.tsx (+ StappenScroll.css)', height: 300,
  summary: 'Desktop-Hoe (D-023): genummerde stappen links, één plakkend app-scherm rechts dat meewisselt met de stap in het midden van het scherm.',
  body: `Nieuw omdat de rail en de drie kolommen van Hoe één scherm per stap tonen; hier deelt een lijst één scherm. Client-component.

| Prop | Effect |
|---|---|
| \`stappen\` | \`HoeStap[]\` uit \`content/hoe.ts\` (nu de drie stappen plus \`margeStap\`) |
| \`label\`, \`lijstLabel\`, \`schermLabel\` | Toegankelijke namen, uit content |

- Een IntersectionObserver met \`rootMargin -45% 0 -45% 0\` kiest de actieve stap: \`is-on\` en \`aria-current="step"\` op de stap, het bijhorende scherm op \`opacity 1\`, de andere \`aria-hidden\`.
- Het scherm plakt op \`top 96px\`, hoogte \`min(640px, 100svh - 120px)\`.
- Met minder beweging wisselt het scherm zonder overgang.
- Alleen vanaf 1024 px. Onder 1024 px blijft de rail van Hoe.`,
  html: `${cap('stap 2 actief')}<div class="amb-row" style="gap:16px;align-items:flex-start"><ol style="margin:0;padding-left:18px;font-size:12px;line-height:2"><li style="opacity:.55">Offerte</li><li><b>Getekend, factuur weg</b></li><li style="opacity:.55">Uurkost</li><li style="opacity:.55">Marge</li></ol><div class="amb-gsm"><div class="scr"><div class="ap"><b>Factuur versturen?</b></div></div></div></div>` })

add({ name: 'RollenTabel', group: 'Inhoud', state: 'Nieuw', src: 'src/components/ui/RollenTabel.tsx (+ RollenTabel.css)', height: 220,
  summary: 'Desktop-Ploeg (D-023): wie ziet wat, zaakvoerder tegen medewerker, als echte tabel.',
  body: `Nieuw: er was geen tabel op de site. Semantische \`table\` met een verborgen \`caption\`, \`th scope="col"\` en \`th scope="row"\`.

- Rijen uit \`boodschap.rollen\`. \`medewerkerBeperkt\` toont de cel gedempt (\`muted\`), "Ja" in \`primary\`.
- Elke rij noemt in de content de BLUEPRINT-rij die ze waar maakt (C25, C27, C42). Nooit "nooit" over bedragen: de baas kan ze aanzetten (C42).
- Kaart op \`surface\`, rand \`border\`, radius \`radius-lg\`.`,
  html: `<table style="width:100%;font-size:12px;border-collapse:collapse"><tr><td></td><th>Zaakvoerder</th><th>Medewerker</th></tr><tr><th style="text-align:left">Werkbon op de gsm</th><td>Ja</td><td>Ja, op werkbonnen die jij toewijst</td></tr><tr><th style="text-align:left">Prijzen, kostprijs en marge</th><td>Ja</td><td style="opacity:.6">Alleen als jij het aanzet</td></tr></table>` })

// ---------------- Figuur ----------------
add({ name: 'BasMoment', group: 'Figuur', state: 'Live', src: 'src/components/bas/ (BasRoute.tsx, figure.ts, moments.ts, Bas.css); ankers: data-bas-anchor in MargeKaart en Demo', height: 260,
  summary: 'Bas, de baas in groene overall, op twee rustige momenten: bij de marge en bij het formulier.',
  body: `D-022 (eigenaar 2026-12-19): Bas blijft, maar rustiger en beter ingepast. Alleen \`BAS_MOMENTS = ['marge', 'demo']\`, op elke breedte.

- **Waar:** in de margestrook (\`marge\`) en naast het formulier (\`r6-demo\`). Hero en Hoe hebben geen Bas meer.
- **Maat:** \`figureHeight()\`: 64 px telefoon, 104 px tablet, 120 px desktop.
- **Nooit over:** een kop, bedrag, veld of knop.
- **Beweging:** één keer bij binnenkomen, alleen \`transform\` en \`opacity\`, ≤ 700 ms. Met minder beweging meteen de eindpose.`,
  html: `${cap('2 momenten: marge, demo')}<div class="amb-row"><div class="amb-circle"></div></div>` })

weg('Document', 'src/components/ui/Document.tsx', 'Het nagetekende papieren vel (offerte, werkbon, factuur). Vervangen door echte app-schermen in AppGsm.')
weg('LekKaart', 'src/components/ui/LekKaart.tsx', 'De kaart met het weggelekte geld in sectie Probleem. Sectie en kaart zijn weg.')
weg('HeroStage', 'src/components/ui/HeroStage.tsx', 'De animatie van vel en kaart in de Hero. De Hero toont nu één app-scherm.')

// ---------------- Formulier ----------------
add({ name: 'DemoForm', group: 'Formulier', state: 'Live', src: 'src/components/ui/DemoForm.tsx (+ DemoForm.css)', height: 520,
  summary: 'Het ene formulier om een demo aan te vragen (D-007, mockup d6).',
  body: `Eén formulier, gerenderd in sectie Demo. De sectie bezit de tweedeling, het component bezit de velden.

| Prop \`layout\` | Effect |
|---|---|
| \`pairs\` (standaard) | Twee velden per rij vanaf 1200 px, zoals d6 |
| \`stack\` | Eén kolom op elke breedte |

- Velden: naam, bedrijf, gsm, e-mail, grootte, "Hoe hoorde je van ons?" (\`bron\`, optioneel), toestemming en een honeypot (\`website\`). Valideren met \`demoSchema\`, versturen naar \`/api/demo\` (alleen mail, D-001).
- Keuzelijst: native \`select\` in \`.amb-demoform-select\` (pijl in CSS op \`currentColor\`), zelfde rand, hoogte en radius als een invoerveld. Opties uit \`content/demo.ts\`; de route zet een onbekende waarde op \`anders\` (D-026). "Telefoontje van Ambacto" (\`telefoontje\`) is voor wie gebeld werd (D-028). Een volgende keuzelijst gebruikt dezelfde klasse.
- Elk invoerveld minstens \`tap\` (44 px) hoog; rand \`border-strong\`, radius \`radius-sm\`.
- Fout: \`status-rood-bg\` plus \`status-rood-fg\`, één zin die zegt wat te doen, focus naar het eerste foute veld. Geen technische fout.
- Standen: idle, sending, done, failed. De knop zegt wat er gebeurt, nooit "OK".
- Stand failed (D-031): zegt dat er niets verstuurd is en dat de velden gevuld blijven; de maillink neemt mee wat er al stond. Nooit "Bedankt" zonder verstuurde mail.
- Geen "gratis" in een label of knop.`,
  html: `${cap('layout="pairs"')}<div class="amb-form pairs"><div class="f">Naam<span class="in">Jan Janssens</span></div><div class="f">Bedrijf<span class="in">Janssens Installaties</span></div><div class="f bad">Gsm<span class="in">04</span><em>Vul je gsm-nummer in zoals 0470 12 34 56.</em></div><div class="f">E-mail<span class="in">jan@voorbeeld.be</span></div><div class="wide"><span class="amb-btn">Vraag een demo aan</span></div></div>
${cap('layout="stack"')}<div class="amb-form stack"><div class="f">Naam<span class="in">Jan Janssens</span></div><div class="f">E-mail<span class="in">jan@voorbeeld.be</span></div><div><span class="amb-btn">Vraag een demo aan</span></div></div>` })

// ---------------- Secties ----------------
const shell = (name, src, summary, body, slot, green = false) => add({ name, group: 'Secties', state: 'Live', src, height: 210, summary, body,
  html: `<div class="amb-shell${green ? ' green' : ''}"><h4>${name}</h4><p>${summary}</p><div class="slot">${slot}</div></div>` })

shell('Nav', 'src/components/sections/Nav.tsx, NavMenu.tsx', 'Vaste balk bovenaan met merk, ankers en de hoofdknop.', 'Sticky balk (`header.amb-nav`) met logo, ankerlinks en de demo-knop (`amb-btn amb-btn-green`). Wisselknop, scrollschaduw en het verbergen van de demo-knop zitten in `NavMenu` (client).', 'merk · ankers · hoofdknop');
shell('Hero', 'src/components/sections/Hero.tsx', 'Eerste scherm: korte regel, h1, één demoknop over de volle breedte, één zin, en het app-scherm werkbon-marge.', 'Vanaf 1024 px (D2, D-023): groen vlak, gecentreerde tekst met lead, witte demoknop plus de link "Bekijk hoe het werkt", en daaronder `AppGsmWaaier` met `MargeKaart vorm="kort"`. Tekst uit `content/boodschap.ts`. Variant A (D-021). Telefoon: tekst boven, `AppGsm crop="top"` eronder, zodat beeld en knop samen in 667 px passen. Vanaf 768 px tekst links, gsm rechts. Eén `h1`. De knop draagt `data-hero-cta`: zolang hij in beeld is, verbergt de Nav zijn demoknop.', 'regel + h1 + knop + zin | AppGsm werkbon-marge');
shell('Hoe', 'src/components/sections/Hoe.tsx', 'Van offerte tot je marge: drie stappen, elk met een app-scherm.', 'Vanaf 1024 px `StappenScroll` met vier stappen (de drie plus `margeStap`) in plaats van de kolommen. Telefoon: een rail om te vegen (scroll-snap, `tabIndex` 0 en een label voor het toetsenbord). Vanaf 768 px drie kolommen. Elke kaart: stapnummer, h3, zin, `AppGsm crop="top"`.', 'stap 1 offerte · stap 2 getekend · stap 3 factureren');
shell('Marge', 'src/components/sections/Marge.tsx', 'Hoe de € 234,50 tot stand komt.', '`MargeKaart` met kop, lead en één regel met een slot-icoon (D-017: alleen de zaakvoerder ziet marge en kostprijs). Bas-moment `marge`.', 'kop + lead | MargeKaart', true);
shell('Ploeg', 'src/components/sections/Ploeg.tsx', 'Voor de baas én de ploeg: drie punten met een icoon.', 'Vanaf 1024 px een lead en `RollenTabel` in plaats van de drie punten; de h2 is gedeeld. Nieuw met D-021, uit `content/ploeg.ts`. Rijen op een telefoon, drie kolommen vanaf 768 px. Iconen als inline SVG op `currentColor`.', '3 × icoon + titel + zin');
shell('Feiten', 'src/components/sections/Feiten.tsx', 'Desktop: strook met vier korte feiten onder de Hero.', 'Nieuw met D-023, alleen vanaf 1024 px (`amb-dt`). Lijst van vier uit `boodschap.feiten`, elk met een inline SVG-icoon op `currentColor` en een bron-rij uit BLUEPRINT (C14, C30, C32, bedrijfsfeit).', '4 × icoon + titel + zin');
shell('Start', 'src/components/sections/Start.tsx', 'Desktop: Zo start je, drie genummerde stappen na de demo.', 'Nieuw met D-023, alleen vanaf 1024 px, net boven Demo. Uit `boodschap.start`. Lijn tussen de nummers, nummers in `primary`. De demo zelf staat als tijdlijn naast het formulier.', '1 — 2 — 3');
shell('Faq', 'src/components/sections/Faq.tsx', 'Veelgestelde vragen als uitklaplijst.', 'Native `details`, geen script. Vier vragen uit `content/faq.ts`. Op een telefoon lagere rijen (52 px).', 'vraag ▸ antwoord');
shell('Demo', 'src/components/sections/Demo.tsx', 'Slotsectie: kop, belofte en het demoformulier.', 'Vanaf 768 px de tijdlijn van drie punten naast de kaart met `DemoForm`. Op een telefoon één zin ("We bellen je binnen 2 werkdagen.") in plaats van de tijdlijn. Bas-moment `r6-demo`. Eén formulier (D-007).', 'kop + tijdlijn | DemoForm', true);
shell('Footer', 'src/components/sections/Footer.tsx', 'Voet met merk, links en juridische pagina’s.', 'Links en e-mailadres uit `content/`. De endorsement-regel komt uit `content/footer.ts` (`endorsement`).', 'merk · links · juridisch');
shell('LegalPage', 'src/components/ui/LegalPage.tsx', 'Pagina voor privacy en voorwaarden uit `content/legal.ts`.', 'Gebruikt de Tailwind-tokens (`text-display-sm`, `text-ink`). Toon een duidelijke "concept"-melding zolang `isDraft` waar is.', 'kop + genummerde artikels');

export const COMPONENTS = C
