import { voorbeeldWerf } from './voorbeeldWerf'

export interface ProbleemRow {
  title: string
  text: string
}

export interface LekPost {
  label: string
  /** Euro that this post took off the margin. */
  amount: number
}

export interface LekKaartContent {
  ariaLabel: string
  badge: string
  werf: string
  heading: string
  leaks: LekPost[]
  /** Sum of the leaks. */
  total: number
  totalLabel: string
}

export interface ProbleemContent {
  heading: string
  lead: string
  rows: ProbleemRow[]
  card: LekKaartContent
}

// The leak is the difference between gepland and werkelijk of the example werf.
const { extraUren, uurkost, extraMateriaal, verschil } = voorbeeldWerf.marge
const ARBEID = extraUren * uurkost

export const probleem: ProbleemContent = {
  heading: 'Waar het geld weglekt',
  lead: 'Een drukke maand voelt goed. Of ze ook iets opbracht, zie je vaak pas maanden later.',
  rows: [
    {
      title: 'Je ziet de marge pas bij de boekhouder',
      text: 'Uren, materiaal en de factuur zitten in drie verschillende plaatsen. Per werf optellen doet niemand.',
    },
    {
      title: 'Meerwerk raakt niet op papier',
      text: 'De klant vraagt er op de werf nog een stopcontact bij. Zonder wijzigingsbon heb je daar later geen bewijs van.',
    },
    {
      title: 'Facturen blijven openstaan',
      text: 'Achter je geld bellen kost je avonden. Wie niet betaalt, krijgt vanzelf een herinnering na 3, 7, 14 en 30 dagen.',
    },
  ],
  card: {
    ariaLabel: `Voorbeeld: ${ARBEID} euro extra arbeid en ${extraMateriaal} euro extra materiaal, samen ${verschil} euro minder marge dan gepland`,
    badge: 'Voorbeeld',
    werf: voorbeeldWerf.project,
    heading: 'Weggelekt op deze werf',
    leaks: [
      { label: `+${extraUren} u arbeid`, amount: ARBEID },
      { label: `+€\u00a0${extraMateriaal} materiaal`, amount: extraMateriaal },
    ],
    total: verschil,
    totalLabel: 'minder marge dan gepland',
  },
}
