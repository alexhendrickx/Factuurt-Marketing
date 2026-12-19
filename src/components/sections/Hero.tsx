import { hero } from '@/content/hero'
import { AppGsm } from '@/components/ui/AppGsm'
import './Hero.css'

/** First screen (D-021, mockup A): headline, one button, trust line, the real app screen below. */
export function Hero() {
  return (
    <section className="amb-hero" id="top">
      <div className="amb-wrap amb-hero-gr">
        <div className="amb-hero-tx">
          <p className="amb-eyebrow">{hero.eyebrow}</p>
          <h1 className="amb-h1">{hero.title}</h1>
          <a className="amb-btn amb-btn-green amb-hero-cta" href={hero.cta.href} data-hero-cta>
            {hero.cta.label}
          </a>
          <p className="amb-small amb-hero-note">{hero.note}</p>
        </div>
        <div className="amb-hero-vis">
          <AppGsm
            shot={hero.shot.slug}
            alt={hero.shot.alt}
            label={hero.shot.label}
            crop="top"
            sizes="(min-width: 768px) 340px, 262px"
            priority
          />
        </div>
      </div>
    </section>
  )
}
