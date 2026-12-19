import { eur, voorbeeldJob as j } from '@/content/voorbeeldJob'

export interface MargeContent {
  titel: string
  lead: string
  onder: string
}

export const marge: MargeContent = {
  titel: `Zo komt die ${eur(j.marge)} tot stand`,
  lead: 'Uren tegen je uurkost, materiaal tegen de aankoopprijs. De rest is je marge.',
  // D-017: this line stays.
  onder: 'Marge en kostprijs ziet alleen de zaakvoerder, niet je ploeg.',
}
