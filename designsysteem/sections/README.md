Ambacto is de app waarmee een vakman (elektricien, loodgieter, aannemer) offertes, werkbonnen en facturen maakt, vaak op de werf. Dit is het handboek van de **marketingsite**: de ene pagina die de app verkoopt. De site volgt de tokens van de app (`mobile/designsysteem`); de bron van elke waarde is `src/styles/tokens.css`. De componenten hier zijn met de hand nagetekend uit de code: ze tonen de look, ze zijn niet de componenten zelf.

## Merk

- **Ambacto-groen** (`primary` #1a4731) is het merk en de hoofdactie. Eén groene hoofdknop per scherm, plus de groene banden (Marge-strook, Demo). Witte tekst erop.
- **Icoon** (tabblad en beginscherm): de groene tegel met de A van de app (company D-200). De bestanden `favicon.ico`, `icon.png` en `apple-icon.png` komen uit `scripts/make-icons.mjs` in de web-repo; teken het icoon nooit na.
- Pagina op `bg`, kaarten op `surface`, rustige vlakken op `surface-2`. Tekst `text`, bijtekst `muted`.
- App-beelden zijn echte schermen uit de app in een `paper-ink`-gsm, met het label "Voorbeeld uit de app" (D-021).
- Eén lettertype: Inter. Bedragen met `tabular-nums`.
- De naam is **Ambacto**. Nooit "FaktuurT" in iets wat een bezoeker ziet.

## Taal en toon

- Nederlands (Vlaams), je-vorm, kort. Domeinwoorden exact zoals de app: offerte, werkbon, factuur, klant, project.
- Knoppen zeggen wat er gebeurt: "Vraag een demo aan", niet "Verstuur" of "OK".
- Het woord "gratis" komt niet voor. Geen belofte die de blueprint niet als `live` heeft.
- Geen "AI", "slim" of "intelligent": Ambacto is een managersysteem voor vakmensen. (Het wettelijke label "Gemaakt met AI." op gegenereerde video's blijft.)
- Geen uitroeptekens, geen grapjes, geen emoji. Fouten zeggen wat te doen.
- Alle zichtbare tekst staat in `src/content/`, nooit in een component.

## Regels voor bouwers

1. **Alleen tokens.** Geen kleurliteral buiten `tokens.css` en `tokens.ts` (guard: `src/styles/__tests__/colour-literals.test.ts`, ratchet). Radius, schaduw en tikvlak ook uit tokens.
2. **Prefix `amb-`** voor elke klasse en elke custom property van de site. Per component een eigen CSS-bestand naast het component.
3. **Minder beweging.** Elke animatie respecteert `prefers-reduced-motion`: het eindbeeld staat er meteen, niets speelt opnieuw. Alleen `transform` en `opacity`. Beweging is functioneel (onthullen, tellen), geen decoratie.
4. **Tikvlak 44 px** (`--tap`) voor alles wat je aantikt, op 375 px zonder horizontaal scrollen.
5. Mobile-first: ontwerp op 375 px, daarna 768 en 1440.
6. Volgorde bij elke wijziging: hergebruik, dan aanpassen met een impactcheck, dan pas nieuw (met kaart, guard en inventaris-rij in dezelfde PR). Zoek elke keer naar componenten die samen kunnen: zie `plan.md`.
7. Bas (de figuur) staat nooit over een kop, regel, bedrag, veld of knop, en alleen bij de marge en het formulier (D-022).
