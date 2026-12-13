export type WerfIcon = 'werkbon' | 'bereik' | 'ploeg' | 'onderaannemers'

export interface WerfItem {
  icon: WerfIcon
  titel: string
  tekst: string
}

export interface WerfContent {
  titel: string
  voorbeeld: string
  items: WerfItem[]
}

export const werf: WerfContent = {
  titel: 'Gemaakt voor wie op de werf staat',
  voorbeeld: 'Voorbeeld: werkbon voor een badkamerrenovatie',
  items: [
    {
      icon: 'werkbon',
      titel: 'Werkbon op de gsm',
      tekst: "Timer, foto's, checklist en de handtekening van de klant.",
    },
    {
      icon: 'bereik',
      titel: 'Werkt zonder bereik',
      tekst:
        'In de kelder van een nieuwbouw werk je gewoon verder. Ambacto stuurt alles door zodra je weer netwerk hebt.',
    },
    {
      icon: 'ploeg',
      titel: 'Je ploeg erbij',
      tekst: 'Nodig medewerkers uit en kies per persoon wat die mag zien en doen.',
    },
    {
      icon: 'onderaannemers',
      titel: 'Onderaannemers',
      tekst: 'Werk samen op één project met wie je inschakelt.',
    },
  ],
}
