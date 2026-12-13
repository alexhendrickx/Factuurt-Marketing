/** Copy of "Voor wie" and "Zo start je" (variant s7, owner 2026-12-13). */

export type StartIcon = 'formulier' | 'bellen' | 'scherm' | 'gsm'

export interface StartStep {
  title: string
  /** Optional second line under the title. */
  note?: string
  icon: StartIcon
}

export interface StartContent {
  heading: string
  lead: string
  stepsHeading: string
  steps: [StartStep, StartStep, StartStep, StartStep]
  link: { label: string; href: string }
}

export const start: StartContent = {
  heading: 'Voor zaken van 2 tot 10 mensen',
  lead: 'Elektriciens, installateurs en sanitair. Jij runt de zaak, je ploeg staat op de werf. Ambacto houdt beide kanten bij in één systeem.',
  stepsHeading: 'Zo start je',
  steps: [
    { title: 'Je vraagt een demo aan.', note: 'Het formulier duurt een minuut.', icon: 'formulier' },
    { title: 'We bellen je binnen 2 werkdagen.', icon: 'bellen' },
    { title: 'We tonen Ambacto op je eigen laatste offerte.', icon: 'scherm' },
    { title: 'We zetten je zaak klaar en je maakt je eerste werkbon.', icon: 'gsm' },
  ],
  link: { label: 'Naar de demo-aanvraag', href: '#demo' },
}
