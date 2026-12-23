import { eur, voorbeeldJob as j } from '@/content/voorbeeldJob'

export interface MargeContent {
  titel: string
  lead: string
  onder: string
}

export const marge: MargeContent = {
  titel: `Zo komt die ${eur(j.marge)} tot stand`,
  lead: 'Uren tegen je uurkost, materiaal tegen de aankoopprijs. De rest is je marge.',
  // D-017 line, reworded by D-024: C42 lets the baas switch amounts on for the whole ploeg.
  onder: 'Marge en kostprijs zie jij. Je ploeg alleen als jij het aanzet.',
}
