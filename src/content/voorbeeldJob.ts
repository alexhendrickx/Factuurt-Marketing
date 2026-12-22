/**
 * The example job of the app screen "Werkbon afgerond" (growth clip `werkbon-marge`, made-up demo
 * data): the one source for every margin number on the page (Hero, Marge). The margin is derived,
 * so a changed input can never leave a stale number behind. Check the screen when these change.
 */

const NBSP = '\u00a0'

/** 708.5 -> "€ 708,50" (non-breaking space, Belgian notation). */
export function eur(n: number): string {
  return `€${NBSP}${n.toLocaleString('nl-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/** 33.1 -> "33" (whole percent, as the app shows it). */
export function procentHeel(n: number): string {
  return Math.round(n).toLocaleString('nl-BE')
}

const round2 = (n: number) => Math.round(n * 100) / 100

const gefactureerd = 708.5
const uren = 4.5
const uurkost = 88
const arbeid = round2(uren * uurkost)
const materiaal = 78
const marge = round2(gefactureerd - arbeid - materiaal)
const pct = (marge / gefactureerd) * 100
const btwTarief = 21
const totaalIncl = round2(gefactureerd * (1 + btwTarief / 100))
const urenTekst = uren.toLocaleString('nl-BE')

export const voorbeeldJob = {
  gefactureerd,
  uren,
  uurkost,
  arbeid,
  materiaal,
  marge,
  pct,
  btwTarief,
  totaalIncl,
  /** Labels of the margin sum (Marge section). */
  labels: {
    gefactureerd: 'Gefactureerd',
    gefactureerdDetail: 'excl. btw',
    arbeid: 'Uren',
    arbeidDetail: `${urenTekst} u × ${eur(uurkost)} uurkost`,
    materiaal: 'Materiaal',
    materiaalDetail: 'aankoopprijs',
    marge: 'Marge',
    /** Short card next to the hero phones (D2, from 1024 px). */
    kortTitel: 'Marge op deze werkbon',
    kosten: 'Uren en materiaal',
    groepLabel: `Voorbeeld: ${eur(gefactureerd)} min ${eur(arbeid)} uren min ${eur(materiaal)} materiaal is ${eur(marge)} marge, ${procentHeel(pct)} procent`,
  },
} as const
