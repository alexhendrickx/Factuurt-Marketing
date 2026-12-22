import { eur, procentHeel, voorbeeldJob as j } from '@/content/voorbeeldJob'

export interface HoeStap {
  nr: number
  titel: string
  tekst: string
  /** Real app screen (a slug from CLIPS in scripts/screenshot-manifest.ts) and its alt text. */
  shot: { slug: string; alt: string }
}

export interface HoeContent {
  titel: string
  lead: string
  /** Shown only while the steps scroll sideways (phone). */
  veeg: string
  /** Accessible name of the step list. */
  lijstLabel: string
  label: string
  stappen: [HoeStap, HoeStap, HoeStap]
  /** From 1024 px (D2): the lead over the scroll steps, and the fourth step that ends on the margin. */
  leadBreed: string
  margeStap: HoeStap
  /** Accessible names of the four-step list and of the screen that changes with the steps. */
  lijstLabelBreed: string
  schermLabel: string
}

export const hoe: HoeContent = {
  titel: 'Van offerte tot je marge',
  lead: 'Drie schermen uit de app.',
  veeg: 'Veeg om ze te zien.',
  lijstLabel: 'Drie stappen in de app',
  label: 'Voorbeeld uit de app',
  stappen: [
    {
      nr: 1,
      titel: 'Offerte in een paar tikken',
      tekst: 'Uit je eigen catalogus, met materiaal en uren.',
      shot: { slug: 'offerte-pakketten', alt: 'Offerte in de app met laadpaal, kabel en plaatsing.' },
    },
    {
      nr: 2,
      titel: 'Getekend, factuur weg',
      tekst: 'De klant tekent de werkbon. Jij verstuurt de factuur met één knop.',
      shot: { slug: 'te-doen-factureren', alt: 'Werkbon getekend, knop Factuur versturen.' },
    },
    {
      nr: 3,
      titel: 'Eén keer je uurkost',
      tekst: 'Wat een uur je echt kost. Daar rekent de marge mee.',
      shot: { slug: 'uurkost-instellen', alt: 'Instelling uurkost per uur in de app.' },
    },
  ],
  leadBreed: 'Eén lijn per klus. Vier schermen uit de app.',
  // C07 margin per werkbon, euro and percent (live).
  margeStap: {
    nr: 4,
    titel: 'Je marge per werkbon',
    tekst: 'In euro en in procent, zodra de werkbon klaar is.',
    shot: { slug: 'werkbon-marge', alt: `Werkbon afgerond: je verdiende ${eur(j.marge)}, ${procentHeel(j.pct)} % marge.` },
  },
  lijstLabelBreed: 'Vier stappen in de app',
  schermLabel: 'Scherm bij de stap',
}
