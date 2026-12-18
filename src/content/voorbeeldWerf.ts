/**
 * The example werf (badkamerrenovatie, Gent): the one source for every document and every
 * margin number on the page (Document, MargeKaart, Hero, Hoe, Werf, Marge). Totals and the
 * margin are derived from the lines, so a changed line can never leave a stale number behind.
 */

const NBSP = ' '

export type DocumentKind = 'offerte' | 'werkbon' | 'factuur'

export interface WerfLijn {
  omschrijving: string
  aantal: number
  eenheidsprijs: number
}

export interface WerfTijdRij {
  datum: string
  start: string
  einde: string
  uren: number
}

export interface WerfTaak {
  omschrijving: string
  datum: string
}

/** 1150 -> "€ 1.150,00" (non-breaking space, Belgian notation). */
export function eur(n: number): string {
  return `€${NBSP}${n.toLocaleString('nl-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/** 1178 -> "1.178" (whole euros, for the margin card). */
export function eurHeel(n: number): string {
  return n.toLocaleString('nl-BE', { maximumFractionDigits: 0 })
}

/** 28.04 -> "28,0" (one decimal, Belgian notation). */
export function procent(n: number): string {
  return n.toLocaleString('nl-BE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}

const round2 = (n: number) => Math.round(n * 100) / 100

const bedrijf = {
  naam: 'Janssens Installaties BV',
  adres: 'Industrieweg 4, 9032 Wondelgem',
  ondernemingsnr: 'Ondernemingsnr: BE 0123.456.789',
  email: 'info@janssens-installaties.example',
  iban: 'IBAN: BE68 5390 0754 7034',
  ibanNummer: 'BE68 5390 0754 7034',
}

const klant = { naam: 'Familie Maes', adres: 'Kerkstraat 12, 9000 Gent' }

const lijnen: WerfLijn[] = [
  { omschrijving: 'Elektriciteit badkamer', aantal: 1, eenheidsprijs: 1150 },
  { omschrijving: 'Sanitair', aantal: 1, eenheidsprijs: 2450 },
  { omschrijving: 'Verwarming', aantal: 1, eenheidsprijs: 1250 },
]

const tijdRijen: WerfTijdRij[] = [
  { datum: '24-11-2026', start: '07:30', einde: '15:30', uren: 8 },
  { datum: '25-11-2026', start: '07:30', einde: '15:30', uren: 8 },
  { datum: '26-11-2026', start: '07:30', einde: '15:30', uren: 8 },
  { datum: '27-11-2026', start: '08:00', einde: '15:00', uren: 7 },
]

const BTW_TARIEF = 21
const subtotaal = round2(lijnen.reduce((som, l) => som + l.aantal * l.eenheidsprijs, 0))
const btw = round2((subtotaal * BTW_TARIEF) / 100)
const totaal = round2(subtotaal + btw)

const uren = tijdRijen.reduce((som, r) => som + r.uren, 0)
const uurkost = 38
const arbeid = uren * uurkost
const materiaal = 2312
const marge = subtotaal - arbeid - materiaal
const gepland = 1662
const extraUren = 5
const extraMateriaal = 112
const verschil = gepland - marge
const margePct = (marge / subtotaal) * 100
const geplandPct = (gepland / subtotaal) * 100
const PROJECT = 'Badkamerrenovatie, Gent'
/** 4850 -> "€ 4.850" (whole euros with a non-breaking space). */
const euHeel = (n: number) => `€${NBSP}${eurHeel(n)}`
/** Share of the invoiced amount, in percent, rounded to two decimals (bar widths). */
const aandeel = (n: number) => Math.round((n / subtotaal) * 10000) / 100

export const voorbeeldWerf = {
  bedrijf,
  klant,
  project: PROJECT,
  lijnen,
  btwTarief: BTW_TARIEF,
  totalen: { subtotaal, btw, totaal },
  offerte: {
    titel: 'OFFERTE',
    nr: 'OF-2026-014',
    datum: '03-11-2026',
    geldigTot: '03-12-2026',
    opmerking: 'Werken starten na goedkeuring van de offerte.',
  },
  werkbon: {
    titel: 'WERKBON',
    nr: 'WB-2026-031',
    datum: '27-11-2026',
    status: 'Afgerond',
    technicus: 'Tom',
    tijdRijen,
    uren,
    totaalRegel: `${uren} u in ${tijdRijen.length} dagen`,
    dagenRegel: `in ${tijdRijen.length} dagen`,
    /** Werkdagen as a range, e.g. "24-11 tot 27-11-2026" (phone summary). */
    periode: `${tijdRijen[0].datum.slice(0, 5)} tot ${tijdRijen[tijdRijen.length - 1].datum}`,
    materialen: [
      'Inbouwtoilet en wastafelmeubel',
      'Koperen leidingen en fittingen',
      'Elektrische vloerverwarming',
    ],
    taken: [
      { omschrijving: 'Elektriciteit badkamer', datum: '25-11-2026' },
      { omschrijving: 'Sanitair', datum: '26-11-2026' },
      { omschrijving: 'Verwarming', datum: '27-11-2026' },
    ] as WerfTaak[],
  },
  factuur: {
    titel: 'FACTUUR',
    nr: '2026-0031',
    datum: '12-12-2026',
    vervaldatum: '11-01-2027',
    termijn: '30 dagen',
    mededeling: '+++002/0260/00196+++',
  },
  /** Labels printed on the sheets (the sheets are copy, so they live here). */
  labels: {
    aan: 'Aan:',
    klant: 'Klant:',
    opmerkingen: 'Opmerkingen:',
    offertenr: 'Offertenr:',
    werkbonnr: 'Werkbonnr:',
    datum: 'Datum:',
    datumKop: 'Datum',
    geldigTot: 'Geldig tot:',
    status: 'Status:',
    technicus: 'Technicus:',
    van: 'Van',
    aanHoofd: 'Aan',
    project: 'Project',
    factuurdatum: 'Factuurdatum',
    vervaldatum: 'Vervaldatum',
    betalingstermijn: 'Betalingstermijn',
    omschrijving: 'Omschrijving',
    aantal: 'Aantal',
    eenheidsprijs: 'Eenheidsprijs',
    btw: 'BTW',
    totaal: 'Totaal',
    totaalExclBtw: 'Totaal excl. btw',
    subtotaal: 'Subtotaal excl. btw',
    btwRegel: 'BTW 21%',
    maatstaf: 'Maatstaf 21% van',
    totaalInclBtw: 'Totaal incl. btw',
    start: 'Start',
    einde: 'Einde',
    duur: 'Duur',
    uren: 'Uren',
    /** Clock in the status bar of the phone mockup. */
    klok: '09:41',
    lijnen: 'lijnen',
    vervalt: 'Vervalt',
    materialen: 'Materialen & diensten',
    taken: 'Uitgevoerde taken',
    ondertekend: 'Ondertekend door klant',
    betalingsgegevens: 'Betalingsgegevens',
    iban: 'IBAN',
    mededeling: 'Mededeling',
    teBetalenVoor: 'Te betalen vóór',
  },
  /** The margin of the example werf. */
  marge: {
    gefactureerd: subtotaal,
    uren,
    uurkost,
    arbeid,
    materiaal,
    marge,
    pct: margePct,
    gepland,
    geplandPct,
    extraUren,
    extraMateriaal,
    verschil,
    /** Bar geometry, percent of the invoiced amount. */
    geplandeKostenAandeel: aandeel(subtotaal - gepland),
    extraKostenAandeel: aandeel(verschil),
  },
  /** Labels of the margin card (hero and marge section), numbers derived from `marge`. */
  margeLabels: {
    heroTitel: 'Marge op deze werkbon',
    voorbeeld: 'Voorbeeld',
    heroOnder: `${procent(margePct)} % van ${euHeel(subtotaal)} gefactureerd`,
    heroAria: `Voorbeeld: de factuur van de werf ${PROJECT}, met daarnaast de marge op deze werf: ${euHeel(marge)}, ${procent(margePct)} procent van ${euHeel(subtotaal)} gefactureerd`,
    gefactureerd: 'Gefactureerd (excl. btw)',
    arbeid: 'Arbeid',
    arbeidDetail: `${uren} u × ${euHeel(uurkost)} uurkost`,
    materiaal: 'Materiaal (aankoop)',
    marge: 'Marge',
    legenda: ['Kosten', 'Meer kosten dan gepland', 'Marge', 'Gepland'],
    groepLabel: `Voorbeeld: ${eurHeel(subtotaal)} min ${eurHeel(arbeid)} min ${eurHeel(materiaal)} is ${eurHeel(marge)} euro marge, ${procent(margePct)} procent`,
    balkLabel: `Gepland was ${euHeel(gepland)} marge (${procent(geplandPct)} procent). Nu is het ${euHeel(marge)} (${procent(margePct)} procent): ${extraUren} uur extra arbeid en ${euHeel(extraMateriaal)} extra materiaal.`,
    notaKlant: klant.naam,
    notaTekst: ` · Gepland was ${euHeel(gepland)} (${procent(geplandPct)}${NBSP}%). Nu ${euHeel(verschil)} minder: ${extraUren} u meer arbeid en ${euHeel(extraMateriaal)} meer materiaal.`,
  },
} as const
