# Plan: wat samengaat, wat weg gaat, wat erbij komt

Volgorde van werk na de bootstrap. Elke stap wacht op een ja van de eigenaar (samenvoegen raakt UI). Bootstrap zelf veranderde geen UI.

## 1. Gedeelde kaartbasis (LekKaart, MargeKaart, Document)

Samenvoegen op het vlak, niet op het component. De drie kaarten betekenen iets anders voor de bezoeker (papier, som, verlies).
1. Voeg `.amb-card` toe aan `base.css`: `background: var(--surface)`, `border: 1px solid var(--border)`, `border-radius: var(--radius)`, `font-variant-numeric: tabular-nums`.
2. Zet `amb-card` op LekKaart en de twee MargeKaart-varianten, haal de dubbele regels uit `LekKaart.css` en `MargeKaart.css`. Document houdt `paper-rule`, `3px` en `shadow-paper` (een vel papier, geen kaart).
3. Kies de schaduw per rol: `shadow-up` voor een kaart naast iets, `shadow-float` voor een zwevende kaart. Controleer elke plek (Hero, Marge, Probleem) op 375, 768 en 1440 voor en na.
4. Guard: ratchet-test die een `box-shadow` of `border-radius` met eigen getal in `LekKaart.css`/`MargeKaart.css` weigert.
5. Kaartstand LekKaart van Samenvoegen naar Live.

## 2. Start's "Jouw laatste offerte" op Document

1. Laat `Document kind="offerte"` zijn inhoud uit een prop nemen (standaard `voorbeeldWerf`), met `content/start.ts` als tweede bron. Een nieuwe prop raakt geen bestaande plek.
2. `OfferteVisual` houdt alleen het monitor-kader en rendert `Document` met `compact`.
3. Verwijder `.sh`, `.sh-top`, `.sh-r`, `.sh-tot` uit `Start.css` (daarmee valt een deel van de 110 px-regels weg).
4. Controleer de stap-animatie en de Bas-anker `start`. Visueel voor en na op 375, 768 en 1440.
5. Guard: de ratchet van stap 1 telt `.sh-` niet meer in `Start.css`.

## 3. Maten op tokens

1. Alle 17 hoogtes tussen 40 en 59 px worden `var(--tap)` of een nieuw `--amb-btn-h`-token, met een ja van de eigenaar op de waarde.
2. `min-h-[44px]` in LegalPage wordt `min-h-[var(--tap)]`.
3. De 85 `font-size`-regels in px: eerst per bestand groeperen op bestaande tokens (`--h3`, `--body`, `--lead`); een nieuwe tekstmaat wordt een token, geen losse px.

## 4. Nieuw: BasMoment (in build)

Component in `src/components/bas/`, ankers in de secties. Daarna in dezelfde PR: kaart naar Live, guard (geen tweede Bas-figuur), inventaris-rij, handboek publiceren.

## 5. Kleine opruiming

- `HeroStage` (700 ms) en `MargeStage` (1050 en 2400 ms) hebben elk eigen vertragingsconstanten: breng ze onder in één bron naast `lib/motion`.
- Tests voor Document (crop en totaalband) en MargeKaart (beide varianten) schrijven; nu heeft geen enkel `ui/`-component een test.

## Staat van de kaarten

| Kaart | Nu | Na |
|---|---|---|
| Document | Live | Live (prop `data`, stap 2) |
| MargeKaart | Live | Live |
| LekKaart | Samenvoegen | Live (stap 1) |
| BasMoment | Nieuw | Live (stap 4) |
| DemoForm | Live | Live |
