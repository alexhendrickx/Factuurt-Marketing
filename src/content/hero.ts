import { voorbeeldWerf } from '@/content/voorbeeldWerf'

export interface HeroContent {
  eyebrow: string
  title: string
  lead: string
  /** Primary button, scrolls to the demo form. The nav hides its own demo button while this one is on screen. */
  ctaPrimary: { label: string; href: string }
  ctaSecondary: { label: string; href: string }
  note: string
  /** Description of the decorative factuur + margin card (a11y). */
  stageLabel: string
}

export const hero: HeroContent = {
  eyebrow: 'Voor elektriciens en installateurs met een ploeg',
  title: 'Zie bij elke werkbon wat je eraan verdiend hebt.',
  lead: 'Ambacto houdt offerte, werkbon en factuur bij elkaar, met je uren en materiaal erbij. Zo zie je per werkbon je marge, in euro en in procent.',
  ctaPrimary: { label: 'Vraag een demo aan', href: '#demo' },
  ctaSecondary: { label: 'Bekijk hoe het werkt', href: '#hoe' },
  note: 'Een gesprek van 30 minuten op je eigen laatste offerte. We bellen je binnen 2 werkdagen.',
  stageLabel: voorbeeldWerf.margeLabels.heroAria,
}
