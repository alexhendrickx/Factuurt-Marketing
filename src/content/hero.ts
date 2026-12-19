import { eur, procentHeel, voorbeeldJob as j } from '@/content/voorbeeldJob'

export interface HeroContent {
  eyebrow: string
  title: string
  /** The one button of the first screen, scrolls to the demo form. The nav hides its own demo button while this one is on screen. */
  cta: { label: string; href: string }
  /** Trust line under the button. */
  note: string
  /** The real app screen in the phone (growth clip, see scripts/screenshot-manifest.ts CLIPS). */
  shot: { slug: string; alt: string; label: string }
}

export const hero: HeroContent = {
  eyebrow: 'Voor elektriciens en installateurs met een ploeg',
  title: 'Zie bij elke werkbon wat je eraan verdiend hebt.',
  cta: { label: 'Vraag een demo aan', href: '#demo' },
  note: '30 minuten, op je eigen laatste offerte.',
  shot: {
    slug: 'werkbon-marge',
    alt: `De app na een afgeronde werkbon: je verdiende ${eur(j.marge)}, ${procentHeel(j.pct)} % marge, met materiaal en uren apart.`,
    label: 'Voorbeeld uit de app',
  },
}
