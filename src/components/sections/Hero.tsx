import { hero } from '@/content/hero'
import { boodschap } from '@/content/boodschap'
import { AppGsmWaaier } from '@/components/ui/AppGsmWaaier'
import { MargeKaart } from '@/components/ui/MargeKaart'
import './Hero.css'

/**
 * First screen. Below 1024 px mockup A (D-021): headline, one button, trust line, the real app
 * screen below. From 1024 px D2 (D-023): green and centred, a lead and a quiet second link, three
 * phones fanned out with the short margin card.
 */
export function Hero() {
  return (
    <section className="amb-hero" id="top">
      <div className="amb-wrap amb-hero-gr">
        <div className="amb-hero-tx">
          <p className="amb-eyebrow">{hero.eyebrow}</p>
          <h1 className="amb-h1">{hero.title}</h1>
          <p className="amb-lead amb-hero-lead amb-dt">{boodschap.lead}</p>
          <a className="amb-btn amb-btn-green amb-hero-cta" href={hero.cta.href} data-hero-cta>
            {hero.cta.label}
          </a>
          <a className="amb-link amb-hero-hoe amb-dt" href={boodschap.hoeLink.href}>
            {boodschap.hoeLink.label}
          </a>
          <p className="amb-small amb-hero-note">{hero.note}</p>
        </div>
        <AppGsmWaaier
          className="amb-hero-vis"
          midden={{
            shot: hero.shot.slug,
            alt: hero.shot.alt,
            label: hero.shot.label,
            crop: 'top',
            sizes: '(min-width: 1280px) 300px, (min-width: 768px) 290px, 262px',
            priority: true,
          }}
          links={hero.waaier.links}
          rechts={hero.waaier.rechts}
        >
          <MargeKaart vorm="kort" />
        </AppGsmWaaier>
      </div>
    </section>
  )
}
