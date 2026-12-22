/**
 * The selling message of the home, in one file (D-023). The research on why a firm of 2 to 10
 * people switches (session ambacto:vakflow) will replace these lines: swap them here, nowhere else.
 * Each line names the BLUEPRINT row (products/faktuurt/BLUEPRINT.md) that makes it true today.
 * Product facts that are not the message (the app steps, FAQ, form) stay in their own files.
 */

export type FeitIcoon = 'belgie' | 'offline' | 'herinnering' | 'kbo'

export interface Feit {
  icoon: FeitIcoon
  titel: string
  tekst: string
}

export interface Rol {
  /** What the row is about. */
  wat: string
  zaakvoerder: string
  medewerker: string
  /** The employee may not, or only on the owner's switch: shown muted. */
  medewerkerBeperkt: boolean
}

export interface StartStap {
  titel: string
  tekst: string
}

export interface Boodschap {
  eyebrow: string
  titel: string
  /** Desktop hero only, under the headline. */
  lead: string
  /** Trust line under the demo button. */
  noot: string
  /** Desktop hero only: the quiet second action next to the demo button. */
  hoeLink: { label: string; href: string }
  /** Desktop fact strip under the hero, and its accessible name. */
  feitenLabel: string
  feiten: [Feit, Feit, Feit, Feit]
  /** Desktop "Voor de baas én de ploeg": the line above the roles table. */
  rollenLead: string
  rollenLabel: string
  rollenKop: { zaakvoerder: string; medewerker: string }
  rollen: Rol[]
  /** Desktop "Zo start je", above the demo form: what happens after the demo. */
  start: { titel: string; stappen: [StartStap, StartStap, StartStap] }
}

export const boodschap: Boodschap = {
  eyebrow: 'Voor elektriciens en installateurs met een ploeg',
  // C07 margin per werkbon, euro and percent (live). D-019 and D-023: stays until the research.
  titel: 'Zie bij elke werkbon wat je eraan verdiend hebt.',
  // C01 offerte, C03 werkbon, C04 hours and materials, C10 werkbon to factuur (all live).
  lead: 'Offerte, werkbon en factuur in één lijn, met je uren en materiaal erbij.',
  noot: '30 minuten, op je eigen laatste offerte.',
  hoeLink: { label: 'Bekijk hoe het werkt', href: '#hoe' },
  feitenLabel: 'Kort over Ambacto',
  feiten: [
    // Company fact: Officina Studios, Belgium (footer, D-016).
    { icoon: 'belgie', titel: 'Gemaakt in België', tekst: 'Door een techstudio in België' },
    // C30 works offline on site, syncs later (live).
    { icoon: 'offline', titel: 'Werkt zonder bereik', tekst: 'Op de werf, synct later' },
    // C14 automatic payment reminders (live); the days are a firm setting, default 3, 7, 14, 30 after the due date.
    { icoon: 'herinnering', titel: 'Herinneringen gaan vanzelf', tekst: 'Na de vervaldag, op dagen die jij kiest' },
    // C32 setup by ondernemingsnummer, KBO lookup (live).
    { icoon: 'kbo', titel: 'Snel opgezet', tekst: 'Met je ondernemingsnummer' },
  ],
  // C25 per-employee rights (timer, photos, checklist, signing, submit). C42 amounts are one
  // switch for the whole firm, off for new firms. So: per employee for the werkbon, firm-wide for money.
  rollenLead: 'Per medewerker kies je wat die op de werkbon mag. Bedragen zet je aan of uit voor de hele ploeg.',
  rollenLabel: 'Wie ziet wat',
  rollenKop: { zaakvoerder: 'Zaakvoerder', medewerker: 'Medewerker' },
  rollen: [
    // C04, C05 (live); C27 employees only reach assigned werkbonnen (live).
    {
      wat: "Werkbon op de gsm: timer, foto's, checklist, handtekening",
      zaakvoerder: 'Ja',
      medewerker: 'Ja, op werkbonnen die jij toewijst',
      medewerkerBeperkt: false,
    },
    // C27 (live).
    { wat: 'Werkbonnen van de hele ploeg', zaakvoerder: 'Ja', medewerker: 'Nee', medewerkerBeperkt: true },
    // C42 (live): no amounts unless the baas allows it. Never "nooit" (D-023).
    { wat: 'Prijzen, kostprijs en marge', zaakvoerder: 'Ja', medewerker: 'Alleen als jij het aanzet', medewerkerBeperkt: true },
  ],
  start: {
    titel: 'Zo start je',
    // After the demo: the demo itself is the timeline next to the form (D-018 promise lives there).
    stappen: [
      // C32 setup by ondernemingsnummer, KBO lookup (live).
      { titel: 'Je zaak staat erin', tekst: 'Je vult je ondernemingsnummer in, je zaakgegevens komen mee.' },
      // C19 UBL import, C20 Billit import (live).
      { titel: 'Je gegevens gaan mee', tekst: 'Uit Billit of een UBL-bestand, zodat je niet opnieuw begint.' },
      // C25 team invites and per-employee rights (live).
      { titel: 'Je ploeg krijgt een uitnodiging', tekst: 'Per medewerker kies je wat die mag.' },
    ],
  },
}
