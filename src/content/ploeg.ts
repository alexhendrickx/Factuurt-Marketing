export interface PloegPunt {
  icoon: 'gsm' | 'ploeg' | 'documenten'
  titel: string
  tekst: string
}

export interface PloegContent {
  titel: string
  punten: [PloegPunt, PloegPunt, PloegPunt]
}

// Claims: C04 (timer, photos, checklist), C05 (signature), C27 (employees see no cost or margin), C10.
export const ploeg: PloegContent = {
  titel: 'Voor de baas én de ploeg',
  punten: [
    { icoon: 'gsm', titel: 'Werkbon op de gsm', tekst: "Timer, foto's, checklist en de handtekening van de klant." },
    { icoon: 'ploeg', titel: 'Je ploeg erbij', tekst: 'Medewerkers zien hun eigen werkbonnen, geen kostprijs of marge.' },
    { icoon: 'documenten', titel: 'Offerte, werkbon, factuur', tekst: 'Eén lijn per klus. Van de getekende werkbon maak je de factuur.' },
  ],
}
