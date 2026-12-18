export interface FooterLink {
  /** Zichtbare tekst. */
  label: string
  /** Doel: pad, mailto: of #-anker. */
  href: string
}

/**
 * Zichtbare bedrijfs-/eigenaarsgegevens (colofon). Nodig o.a. voor de
 * eigendomsverificatie van de betaalprovider: de accounthouder, het publieke
 * e-mailadres en de bedrijfsactiviteit moeten publiek op de site staan.
 */
export interface BusinessInfo {
  /** Wettelijke naam van de uitbater/accounthouder. */
  name: string
  /** Publiek e-mailadres — moet matchen met het betaalprovider-account. */
  email: string
  /** Korte omschrijving van de bedrijfsactiviteit, je-vorm. */
  activity: string
  /** BE-ondernemingsnummer/BTW (bv. 'BE 0123.456.789'); leeg → niet renderen. */
  ondernemingsnummer: string
  /** Vestigingsadres, één regel; leeg → niet renderen. */
  address: string
}

export interface FooterContent {
  /** Korte merkregel/tagline onder de merknaam, je-vorm. */
  tagline: string
  /** aria-label van de linklijst. */
  linksLabel: string
  /** Privacy, voorwaarden, contact. */
  links: FooterLink[]
  /** Kop boven het bedrijfsgegevens-blok. */
  businessHeading: string
  /** Colofon: accounthouder, e-mail en activiteit (+ optioneel nummer/adres). */
  business: BusinessInfo
  /**
   * Copyright-regel MET '{year}'-placeholder; de component vervangt {year}
   * door het runtime-jaar. Zo staat er GEEN hardcoded jaartal in de component
   * én geen los jaartal in de content.
   */
  copyrightTemplate: string
  /** Maker-regel onder de copyright. */
  endorsement: string
  /** Zegt dat de documenten en cijfers op de pagina voorbeelden zijn (D-016). */
  exampleNote: string
}

export const footer: FooterContent = {
  tagline: 'Een manager voor de zaak achter je vak.',
  endorsement: 'Ambacto is gemaakt door Officina Studios, een techstudio in België.',
  exampleNote: 'Documenten en cijfers op deze pagina zijn voorbeelden.',
  linksLabel: 'Links',
  links: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Algemene voorwaarden', href: '/voorwaarden' },
    { label: 'Contact', href: 'mailto:info@ambacto.be' },
  ],
  businessHeading: 'Bedrijfsgegevens',
  business: {
    name: 'Alex Hendrickx',
    email: 'info@ambacto.be',
    activity:
      'Ambacto helpt zelfstandige elektriciens in België met de zakelijke kant van het vak: offertes, werkbonnen, facturen en opvolging.',
    // Vul in zodra beschikbaar; leeg → wordt niet getoond.
    ondernemingsnummer: 'BE 1040.203.254',
    address: 'Elzendreef 18, 2970 Schilde',
  },
  copyrightTemplate: '© {year} Ambacto',
}
