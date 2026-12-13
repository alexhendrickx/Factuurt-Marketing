import { eur, voorbeeldWerf } from './voorbeeldWerf'

const NBSP = ' '
const { bedrijf, lijnen, totalen, werkbon } = voorbeeldWerf

export interface StartStep {
  title: string
  /** Optional second line under the title. */
  note?: string
}

export interface StartContent {
  heading: string
  lead: string
  stepsHeading: string
  steps: [StartStep, StartStep, StartStep, StartStep]
  /** Step 1: the demo form, as a card. */
  form: { title: string; timer: string; cta: string; href: string }
  /** Step 2: the ringing phone. */
  call: { incoming: string; initial: string; name: string; sub: string; pill: string }
  /** Step 3: the visitor's own latest offerte on a monitor. Numbers come from the example werf. */
  offerte: {
    monitorTitle: string
    firm: string
    address: string
    kind: string
    voorbeeld: string
    thDescription: string
    thTotal: string
    rows: { label: string; amount: string }[]
    totalLabel: string
    total: string
  }
  /** Step 4: the first werkbon on a phone. */
  werkbon: {
    title: string
    voorbeeld: string
    hoursLabel: string
    hours: string
    checklist: string
    sign: string
    finish: string
    badge: string
  }
  link: { label: string; href: string }
}

export const start: StartContent = {
  heading: 'Voor zaken van 2 tot 10 mensen',
  lead: 'Elektriciens, installateurs en sanitair. Jij runt de zaak, je ploeg staat op de werf. Ambacto houdt beide kanten bij in één systeem.',
  stepsHeading: 'Zo start je',
  steps: [
    { title: 'Je vraagt een demo aan.', note: 'Het formulier duurt een minuut.' },
    { title: 'We bellen je binnen 2 werkdagen.' },
    { title: 'We tonen Ambacto op je eigen laatste offerte.' },
    { title: 'We zetten je zaak klaar en je maakt je eerste werkbon.' },
  ],
  form: { title: 'Vraag een demo aan', timer: '1 min', cta: 'Vraag een demo aan', href: '#demo' },
  call: {
    incoming: 'Inkomende oproep',
    initial: 'A',
    name: 'Ambacto',
    sub: 'belt je',
    pill: 'Binnen 2 werkdagen',
  },
  offerte: {
    monitorTitle: 'Jouw laatste offerte',
    firm: bedrijf.naam,
    address: bedrijf.adres,
    kind: voorbeeldWerf.offerte.titel,
    voorbeeld: 'Voorbeeld',
    thDescription: voorbeeldWerf.labels.omschrijving,
    thTotal: voorbeeldWerf.labels.totaal,
    rows: lijnen.map((l) => ({ label: l.omschrijving, amount: eur(l.aantal * l.eenheidsprijs) })),
    totalLabel: voorbeeldWerf.labels.totaalInclBtw,
    total: eur(totalen.totaal),
  },
  werkbon: {
    title: 'Werkbon',
    voorbeeld: 'Voorbeeld',
    hoursLabel: 'Uren geklokt',
    hours: `${werkbon.uren}${NBSP}u`,
    checklist: 'Checklist',
    sign: 'Klant tekent',
    finish: 'Werkbon afronden',
    badge: 'Je eerste werkbon',
  },
  link: { label: 'Naar de demo-aanvraag', href: '#demo' },
}
