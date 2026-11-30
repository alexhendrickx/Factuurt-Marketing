export type BetaType = 'vakman' | 'partner'

export interface BetaTypeCopy {
  /** Label van de schakelaar. */
  toggleLabel: string
  /** Label van de select. */
  sizeLabel: string
  /** Opties van de select (waarde = opgeslagen waarde). */
  sizeOptions: readonly string[]
  /** Verzendknop-label. */
  submitLabel: string
}

export interface BetaContent {
  heading: string
  body: string
  quote: string
  quoteDisclaimer: string
  /** Drie stappen na de aanmelding (linkerpaneel). */
  stepsAriaLabel: string
  steps: readonly { title: string; note: string }[]
  reassure: string
  toggleAriaLabel: string
  types: Record<BetaType, BetaTypeCopy>
  fields: {
    naam: string
    bedrijf: string
    email: string
    gsm: string
    sizePlaceholder: string
  }
  honeypotLabel: string
  consentBefore: string
  consentLinkLabel: string
  consentHref: string
  submittingLabel: string
  successTitle: (voornaam: string) => string
  successTitleFallback: string
  errorMessage: string
}

export const beta: BetaContent = {
  heading: 'Weet je na een grote werf of je eraan verdiend hebt?',
  body: 'FaktuurT toont per werf je uren, materiaal en marge. We zoeken 10 elektriciens en installateurs die het gratis willen testen en zeggen wat beter moet.',
  quote:
    'Stel dat je €65 per uur rekent en een uur je €88 kost. Op een werf van 120 uur verlies je dan €2.760.',
  quoteDisclaimer: 'Voorbeeldberekening, geen echte klant.',
  stepsAriaLabel: 'Wat er na je aanmelding gebeurt',
  steps: [
    { title: 'Je meldt je aan', note: 'Duurt een minuut.' },
    { title: 'We bellen je binnen 2 werkdagen', note: 'Kort gesprek over hoe jij nu werkt.' },
    { title: 'Samen zetten we je eerste werf in FaktuurT', note: 'Gratis zolang de beta loopt.' },
  ],
  reassure: 'Geen verkoopmails. Je gegevens blijven bij ons.',
  toggleAriaLabel: 'Ik ben',
  types: {
    vakman: {
      toggleLabel: 'Ik ben vakman',
      sizeLabel: 'Hoeveel mensen op de werf?',
      sizeOptions: ['Alleen ik', '2–5', '6–10', 'Meer dan 10'],
      submitLabel: 'Meld me aan als beta-tester',
    },
    partner: {
      toggleLabel: 'Ik ben boekhouder',
      sizeLabel: 'Hoeveel klanten in de bouw of installatie?',
      sizeOptions: ['1–10', '11–50', '51–200', 'Meer dan 200'],
      submitLabel: 'Plan een kennismaking als partner',
    },
  },
  fields: {
    naam: 'Naam',
    bedrijf: 'Bedrijf',
    email: 'E-mail',
    gsm: 'Gsm',
    sizePlaceholder: 'Maak een keuze',
  },
  honeypotLabel: 'Laat dit veld leeg',
  consentBefore:
    'Ik ga akkoord dat FaktuurT mijn gegevens bewaart om me te contacteren over de beta. Zie de ',
  consentLinkLabel: 'privacyverklaring',
  consentHref: '/privacy',
  submittingLabel: 'Bezig met versturen…',
  successTitle: (voornaam) => `Bedankt, ${voornaam}. We bellen je deze week.`,
  successTitleFallback: 'Bedankt. We bellen je deze week.',
  errorMessage:
    'Er ging iets mis bij het versturen. Probeer het straks opnieuw of gebruik het contactformulier hieronder.',
}
