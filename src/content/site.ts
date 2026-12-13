export interface SiteContent {
  brand: { name: string }
  /** Canonieke basis-URL van deze site (voor OG, canonical, sitemap). */
  url: string
  meta: { title: string; description: string; keywords: string[] }
}

/** Marketing domain: env-configurable, defaults to the live domain (ambacto.be since 2026-12-07). */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ambacto.be'

export const site: SiteContent = {
  brand: { name: 'Ambacto' },
  url: siteUrl,
  meta: {
    title: 'Ambacto — een manager voor de zaak achter je vak',
    description:
      'Ambacto doet de zakelijke kant mee voor zelfstandige elektriciens in België: offertes, werkbonnen, facturen en opvolging op je telefoon. Jij blijft de baas. Werkt ook offline.',
    // Doel-zoektermen uit PLAN §9.
    keywords: [
      'offerte app elektricien',
      'werkbon app',
      'factuur app zelfstandige',
      'facturatie elektricien België',
      'offerte maken werf',
    ],
  },
}
