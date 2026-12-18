import { eur, voorbeeldWerf, type DocumentKind } from '@/content/voorbeeldWerf'

const TOTAAL = eur(voorbeeldWerf.totalen.totaal)

export interface HoeStap {
  nr: number
  titel: string
  tekst: string
  /** What the step carries over from the previous one. */
  mee: string
  /** Phone caption above the summary sheet in the tab (pattern C). */
  samenvatting: string
  doc: DocumentKind
}

export interface HoeContent {
  titel: string
  lead: string
  voorbeeld: string
  /** Accessible name of the phone tab list. */
  tabsLabel: string
  stappen: HoeStap[]
}

export const hoe: HoeContent = {
  titel: 'Van offerte tot betaalde factuur, in één lijn',
  lead: 'Elke stap neemt over wat je al ingaf. Je typt niets twee keer.',
  voorbeeld: 'Voorbeeld: badkamerrenovatie in Gent',
  tabsLabel: 'Offerte, werkbon en factuur van het voorbeeld',
  stappen: [
    {
      nr: 1,
      titel: 'Offerte',
      tekst: 'Kies posten uit je eigen prijslijst. De klant keurt de offerte online goed.',
      mee: 'Hier typ je klant en posten één keer.',
      samenvatting: `Je maakt de offerte met posten uit je eigen prijslijst: ${TOTAAL}.`,
      doc: 'offerte',
    },
    {
      nr: 2,
      titel: 'Werkbon',
      tekst:
        "De goedgekeurde offerte wordt een werkbon. Je ploeg klokt uren, neemt foto's, vinkt de checklist af en laat de klant tekenen.",
      mee: "Klant en posten komen mee. Jij voegt uren, materiaal en foto's toe.",
      samenvatting: 'Je ploeg werkt de werkbon af op de gsm. De klant tekent ter plaatse.',
      doc: 'werkbon',
    },
    {
      nr: 3,
      titel: 'Factuur',
      tekst: 'Eén tik maakt van de werkbon een factuur. Ambacto stuurt ze en volgt de betaling op.',
      mee: 'Klant, posten en totaal komen mee.',
      samenvatting: `De factuur volgt uit de getekende werkbon: dezelfde ${TOTAAL}.`,
      doc: 'factuur',
    },
  ],
}
