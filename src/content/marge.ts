export interface MargeContent {
  titel: string
  lead: string
  voorbeeld: string
  project: string
  onder: string
}

export const marge: MargeContent = {
  titel: 'Per werkbon zie je wat er overblijft',
  lead: 'Ambacto zet je uren tegen de uurkost van elke medewerker en je materiaal tegen de aankoopprijs. Wat overblijft, is je marge.',
  voorbeeld: 'Voorbeeld',
  project: 'Badkamerrenovatie, Gent',
  // D-017: this line stays. The "per klant" sentence before it went with the cut list (2026-12-13).
  onder: 'Marge en kostprijs ziet alleen de zaakvoerder, niet je ploeg.',
}
