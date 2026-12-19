import { hoe } from '@/content/hoe'
import { AppGsm } from '@/components/ui/AppGsm'
import { StappenScroll } from '@/components/ui/StappenScroll'
import './Hoe.css'

/**
 * Hoe het werkt. Below 1024 px (D-021): three real app screens, a sideways rail with snap on the
 * phone and three columns from 768 px. From 1024 px (D2, D-023): four scroll steps beside one
 * sticky screen that follows them.
 */
export function Hoe() {
  return (
    <section className="amb-hoe" id="hoe">
      <div className="amb-wrap">
        <h2 className="amb-rv">{hoe.titel}</h2>
        <p className="amb-lead amb-rv amb-d1 amb-mb">
          {hoe.lead} <span className="amb-hoe-veeg">{hoe.veeg}</span>
        </p>
        <p className="amb-lead amb-rv amb-d1 amb-dt">{hoe.leadBreed}</p>
        {/* tabIndex: a scrollable region must be reachable by keyboard. */}
        <ol className="amb-hoe-rail amb-mb" aria-label={hoe.lijstLabel} tabIndex={0}>
          {hoe.stappen.map((s) => (
            <li key={s.nr} className="amb-hoe-card">
              <span className="amb-hoe-n amb-num" aria-hidden="true">
                {s.nr}
              </span>
              <h3>{s.titel}</h3>
              <p>{s.tekst}</p>
              <AppGsm shot={s.shot.slug} alt={s.shot.alt} crop="top" sizes="(min-width: 768px) 300px, 222px" />
            </li>
          ))}
        </ol>
        <StappenScroll
          className="amb-hoe-scroll amb-dt"
          stappen={[...hoe.stappen, hoe.margeStap]}
          label={hoe.label}
          lijstLabel={hoe.lijstLabelBreed}
          schermLabel={hoe.schermLabel}
        />
      </div>
    </section>
  )
}
