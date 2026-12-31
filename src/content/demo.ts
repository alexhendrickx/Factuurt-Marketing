/** Copy of the demo section and its form (variant d8, owner 2026-12-13; D-007). */

export interface DemoSizeOption {
  /** Stored and mailed value. */
  value: string
  label: string
}

export interface DemoContent {
  heading: string
  /** What happens after the request; the middle point is highlighted. */
  timeline: readonly [string, string, string]
  timelineLabel: string
  /** Phone: one line in place of the timeline (D-018 promise). */
  lead: string
  form: {
    ariaLabel: string
    naam: string
    bedrijf: string
    gsm: string
    email: string
    sizeLegend: string
    sizeOptions: readonly DemoSizeOption[]
    /** Optional channel question (funnel, 2026-12-23). The first option is the empty "no answer". */
    bronLabel: string
    bronPlaceholder: string
    bronOptions: readonly DemoSizeOption[]
    consentBefore: string
    consentLinkLabel: string
    consentHref: string
    honeypotLabel: string
    invalid: string
    submit: string
    submitting: string
    /** Shown when the route fails (not configured, rate limit, mail down). */
    failed: string
    failedLinkLabel: string
    failedHref: string
    accountantBefore: string
    accountantLinkLabel: string
    accountantHref: string
  }
  done: string
}

const contactMail = 'info@ambacto.be'

export const demo: DemoContent = {
  heading: 'Vraag een demo aan',
  timeline: ['Je vraagt aan', 'We bellen binnen 2 werkdagen', '30 minuten demo op je eigen laatste offerte'],
  timelineLabel: 'Zo gaat het na je aanvraag',
  lead: 'We bellen je binnen 2 werkdagen.',
  form: {
    ariaLabel: 'Demo-aanvraag',
    naam: 'Naam',
    bedrijf: 'Bedrijf',
    gsm: 'Gsm',
    email: 'E-mail',
    sizeLegend: 'Hoeveel mensen op de werf?',
    sizeOptions: [
      { value: '1', label: '1' },
      { value: '2-5', label: '2 tot 5' },
      { value: '6-10', label: '6 tot 10' },
      { value: '10+', label: 'meer dan 10' },
    ],
    bronLabel: 'Hoe hoorde je van ons?',
    bronPlaceholder: 'Kies (niet verplicht)',
    bronOptions: [
      { value: 'youtube', label: 'YouTube' },
      { value: 'tiktok', label: 'TikTok' },
      { value: 'instagram', label: 'Instagram' },
      { value: 'linkedin', label: 'LinkedIn' },
      { value: 'google', label: 'Google' },
      { value: 'kennis', label: 'Via iemand die ik ken' },
      // D-028: for people who were called by us.
      { value: 'telefoontje', label: 'Telefoontje van Ambacto' },
      { value: 'anders', label: 'Anders' },
    ],
    consentBefore: 'Ik ga akkoord dat Ambacto mijn gegevens gebruikt om me te contacteren.',
    consentLinkLabel: 'privacyverklaring',
    consentHref: '/privacy',
    honeypotLabel: 'Laat dit veld leeg',
    invalid: 'Vul de gemarkeerde velden in om verder te gaan.',
    submit: 'Vraag een demo aan',
    submitting: 'Even geduld…',
    failed: 'Je aanvraag is niet verstuurd. Wat je invulde, staat er nog. Probeer het zo opnieuw of mail ons op',
    failedLinkLabel: contactMail,
    failedHref: `mailto:${contactMail}?subject=Demo-aanvraag`,
    accountantBefore: 'Ben je boekhouder?',
    accountantLinkLabel: 'Plan een kennismaking.',
    accountantHref: `mailto:${contactMail}?subject=Kennismaking%20boekhouder`,
  },
  done: 'Bedankt, we bellen je binnen 2 werkdagen.',
}
