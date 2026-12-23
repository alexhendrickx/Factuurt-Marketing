export interface LegalSection {
  /** Kop van de subsectie. */
  heading: string
  /** Eén of meer alinea's. */
  paragraphs: string[]
}

export interface LegalPageContent {
  /** Pagina-titel (h1) + <title>. */
  title: string
  /** Korte beschrijving voor metadata. */
  description: string
  /** Datum laatste update, menselijk leesbaar. */
  updated: string
  /**
   * CONCEPT-vlag: zolang true toont de pagina een zichtbare disclaimer dat de
   * tekst juridisch nagezien moet worden vóór livegang. Zet op false zodra de
   * definitieve tekst is goedgekeurd.
   */
  isDraft: boolean
  /** Zin die als disclaimer verschijnt zolang isDraft true is. */
  draftNotice: string
  sections: LegalSection[]
}

// LET OP — CONCEPTTEKST. Dit is een redelijk, Belgisch-gericht stramien, geen
// juridisch advies. Laat nazien door iemand met kennis van GDPR/BE-recht en
// vul bedrijfsgegevens (ondernemingsnummer, adres) in vóór livegang.

const draftNotice =
  'Dit is een conceptversie. De definitieve tekst wordt nog juridisch nagezien voor livegang.'

export const privacy: LegalPageContent = {
  title: 'Privacyverklaring',
  description:
    'Hoe Ambacto omgaat met je persoonsgegevens: welke data we verwerken, waarom, hoe lang en welke rechten je hebt.',
  updated: '30 november 2026',
  isDraft: true,
  draftNotice,
  sections: [
    {
      heading: 'Wie zijn we',
      paragraphs: [
        'Ambacto is een dienst voor zelfstandige elektriciens in België. Voor vragen over je gegevens mail je naar info@ambacto.be. Ambacto wordt aangeboden door Alex Hendrickx, Elzendreef 18, 2970 Schilde, ondernemingsnummer BE 1040.203.254.',
      ],
    },
    {
      heading: 'Welke gegevens we verzamelen',
      paragraphs: [
        'Via het formulier om een demo aan te vragen verwerken we de gegevens die je invult. Wat dat precies is, staat hieronder bij "Demo-aanvraag". Mail je ons, dan verwerken we je e-mailadres en je bericht om je vraag te beantwoorden.',
        'Deze site plaatst geen cookies en bewaart niets op je toestel. We tellen bezoeken met Vercel Web Analytics, zonder cookies en zonder je IP-adres op te slaan. Vercel maakt daarvoor per dag een anonieme code die niet naar jou terug te leiden is. We zien alleen totalen: hoeveel bezoeken per pagina, per land, per soort toestel en per website waarvan je kwam. Uit de link sturen we alleen de utm-labels door (zoals utm_source), geen andere gegevens.',
      ],
    },
    {
      heading: 'Waarom en op welke grondslag',
      paragraphs: [
        'We gebruiken je contactgegevens uitsluitend om je aanvraag of bericht te beantwoorden. De grondslag is je toestemming en ons gerechtvaardigd belang om op vragen te reageren.',
        'Bezoeken tellen we om te zien welke berichten en pagina’s werken. De grondslag is ons gerechtvaardigd belang; omdat de telling anoniem is en niets op je toestel plaatst, vragen we er geen toestemming voor.',
      ],
    },
    {
      heading: 'Hoe lang we gegevens bewaren',
      paragraphs: [
        'We bewaren mails niet langer dan nodig om je vraag af te handelen en eventuele opvolging te doen. Daarna verwijderen we ze.',
      ],
    },
    {
      heading: 'Demo-aanvraag',
      paragraphs: [
        'Als je een demo aanvraagt, bewaren we je naam, je bedrijf (als je dat invult), je e-mailadres, je gsm-nummer, hoeveel mensen er op de werf werken, hoe je van ons hoorde (als je dat kiest), het tijdstip van je toestemming en waar je vandaan kwam (de bron in de link waarmee je op de site belandde, zoals utm_source).',
        'We gebruiken deze gegevens enkel om je te contacteren over de demo, bijvoorbeeld om je op te bellen en een moment af te spreken. We gebruiken ze niet voor andere doeleinden en sturen geen verkoopmails.',
        'De grondslag is je toestemming (artikel 6, lid 1, a AVG), die je geeft door het vakje op het formulier aan te vinken.',
        'We verwijderen je gegevens 12 maanden na ons laatste contact met je, of eerder als je erom vraagt.',
        'We ontvangen je aanvraag per e-mail via Resend en bewaren ze in onze mailbox.',
        'Je kunt je toestemming op elk moment intrekken, zonder reden en zonder gevolgen. Mail naar info@ambacto.be en we verwijderen je gegevens. Ingetrokken toestemming raakt de verwerking van vóór het intrekken niet.',
      ],
    },
    {
      heading: 'Delen met derden',
      paragraphs: [
        'Voor het versturen van formulier-e-mails gebruiken we Resend als verwerker. Vercel host de site en telt de bezoeken, ook als verwerker. We verkopen je gegevens nooit en delen ze niet voor commerciële doeleinden.',
      ],
    },
    {
      heading: 'Je rechten',
      paragraphs: [
        'Je hebt recht op inzage, correctie en verwijdering van je gegevens, en je kunt bezwaar maken tegen de verwerking. Mail daarvoor naar info@ambacto.be. Je kunt ook klacht indienen bij de Gegevensbeschermingsautoriteit.',
      ],
    },
  ],
}

export const voorwaarden: LegalPageContent = {
  title: 'Algemene voorwaarden',
  description:
    'De voorwaarden voor het gebruik van Ambacto en deze website.',
  updated: '14 juli 2026',
  isDraft: true,
  draftNotice,
  sections: [
    {
      heading: 'Toepassing',
      paragraphs: [
        'Deze voorwaarden zijn van toepassing op het gebruik van de Ambacto-app en deze website. Door de dienst te gebruiken, ga je met deze voorwaarden akkoord. [Definitieve versie in te vullen door de aanbieder.]',
      ],
    },
    {
      heading: 'De dienst',
      paragraphs: [
        'Ambacto helpt zelfstandige elektriciens met de zakelijke kant van het vak: offertes, werkbonnen, facturen en opvolging. We doen ons best om de dienst betrouwbaar en beschikbaar te houden, maar kunnen ononderbroken beschikbaarheid niet garanderen.',
      ],
    },
    {
      heading: 'Jouw verantwoordelijkheid',
      paragraphs: [
        'Je blijft zelf verantwoordelijk voor de juistheid van de gegevens die je in de app invoert en voor de fiscale en wettelijke conformiteit van je facturen. Ambacto is een hulpmiddel, geen boekhoudkundig of juridisch advies.',
      ],
    },
    {
      heading: 'Aansprakelijkheid',
      paragraphs: [
        'We zijn niet aansprakelijk voor indirecte schade die voortvloeit uit het gebruik van de dienst, voor zover wettelijk toegestaan.',
      ],
    },
    {
      heading: 'Wijzigingen',
      paragraphs: [
        'We kunnen deze voorwaarden aanpassen. Belangrijke wijzigingen kondigen we op een redelijke manier aan.',
      ],
    },
  ],
}
