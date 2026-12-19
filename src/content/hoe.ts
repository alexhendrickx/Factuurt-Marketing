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
}
