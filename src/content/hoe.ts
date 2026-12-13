import type { DocumentKind } from '@/content/voorbeeldWerf'

export interface HoeStap {
  nr: number
  titel: string
  tekst: string
  /** What the step carries over from the previous one. */
  mee: string
  doc: DocumentKind
}

export interface HoeContent {
  titel: string
  lead: string
  voorbeeld: string
  stappen: HoeStap[]
}

export const hoe: HoeContent = {
  titel: 'Van offerte tot betaalde factuur, in één lijn',
  lead: 'Elke stap neemt over wat je al ingaf. Je typt niets twee keer.',
  voorbeeld: 'Voorbeeld: badkamerrenovatie in Gent',
  stappen: [
    {
      nr: 1,
      titel: 'Offerte',
      tekst: 'Kies posten uit je eigen prijslijst. De klant keurt de offerte online goed.',
      mee: 'Hier typ je klant en posten één keer.',
      doc: 'offerte',
    },
    {
      nr: 2,
      titel: 'Werkbon',
      tekst:
        "De goedgekeurde offerte wordt een werkbon. Je ploeg klokt uren, neemt foto's, vinkt de checklist af en laat de klant tekenen.",
      mee: "Klant en posten komen mee. Jij voegt uren, materiaal en foto's toe.",
      doc: 'werkbon',
    },
    {
      nr: 3,
      titel: 'Factuur',
      tekst: 'Eén tik maakt van de werkbon een factuur. Ambacto stuurt ze en volgt de betaling op.',
      mee: 'Klant, posten en totaal komen mee.',
      doc: 'factuur',
    },
  ],
}
