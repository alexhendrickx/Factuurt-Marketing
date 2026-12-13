import { hero } from '@/content/hero'
import { Document } from '@/components/ui/Document'
import { HeroStage } from '@/components/ui/HeroStage'
import { MargeKaart } from '@/components/ui/MargeKaart'
import './Hero.css'

export function Hero() {
  return (
    <section className="amb-hero" id="top">
      <div className="amb-wrap amb-hero-gr">
        <div className="amb-hero-tx">
          <p className="amb-eyebrow">{hero.eyebrow}</p>
          <h1 className="amb-h1">{hero.title}</h1>
          <p className="amb-lead">{hero.lead}</p>
          <div className="amb-hero-acts">
            <a className="amb-btn amb-btn-green" href={hero.ctaPrimary.href} data-hero-cta>
              {hero.ctaPrimary.label}
            </a>
            <a className="amb-link" href={hero.ctaSecondary.href}>
              {hero.ctaSecondary.label}
            </a>
          </div>
          <p className="amb-small amb-hero-note">{hero.note}</p>
        </div>
        <HeroStage label={hero.stageLabel}>
          <div className="amb-hero-bas" data-bas-anchor="r6-hero" aria-hidden="true" />
          <div className="amb-hero-pn" aria-hidden="true">
            <div className="amb-hero-sw">
              <Document kind="offerte" />
              <Document kind="werkbon" />
              <Document kind="factuur" />
            </div>
            {/* Under 600 px the factuur shows as a summary with its total at 22 px (pattern A). */}
            <Document kind="factuur" variant="samenvatting" className="amb-hero-sum" />
          </div>
          <MargeKaart variant="hero" />
        </HeroStage>
      </div>
    </section>
  )
}
