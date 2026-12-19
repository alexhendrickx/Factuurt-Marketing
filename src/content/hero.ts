import { eur, procentHeel, voorbeeldJob as j } from '@/content/voorbeeldJob'
import { boodschap } from '@/content/boodschap'

export interface HeroContent {
  eyebrow: string
  title: string
  /** The one button of the first screen, scrolls to the demo form. The nav hides its own demo button while this one is on screen. */
  cta: { label: string; href: string }
  /** Trust line under the button. */
  note: string
  /** The real app screen in the phone (growth clip, see scripts/screenshot-manifest.ts CLIPS). */
  shot: { slug: string; alt: string; label: string }
  /** From 1024 px (D2): the two phones beside the main screen, decorative. */
  waaier: { links: string; rechts: string }
}

export const hero: HeroContent = {
  // The message lines live in boodschap.ts (one file to swap after the research, D-023).
  eyebrow: boodschap.eyebrow,
  title: boodschap.titel,
  cta: { label: 'Vraag een demo aan', href: '#demo' },
  note: boodschap.noot,
  shot: {
    slug: 'werkbon-marge',
    alt: `De app na een afgeronde werkbon: je verdiende ${eur(j.marge)}, ${procentHeel(j.pct)} % marge, met materiaal en uren apart.`,
    label: 'Voorbeeld uit de app',
  },
  waaier: { links: 'offerte-pakketten', rechts: 'te-doen-factureren' },
}
