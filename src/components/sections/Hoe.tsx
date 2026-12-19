import { hoe } from '@/content/hoe'
import { AppGsm } from '@/components/ui/AppGsm'
import './Hoe.css'

/** Hoe het werkt (D-021): three real app screens. Phone: a sideways rail with snap. From 768 px: three columns. */
export function Hoe() {
  return (
    <section className="amb-hoe" id="hoe">
      <div className="amb-wrap">
        <h2 className="amb-rv">{hoe.titel}</h2>
        <p className="amb-lead amb-rv amb-d1">
          {hoe.lead} <span className="amb-hoe-veeg">{hoe.veeg}</span>
        </p>
        {/* tabIndex: a scrollable region must be reachable by keyboard. */}
        <ol className="amb-hoe-rail" aria-label={hoe.lijstLabel} tabIndex={0}>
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
      </div>
    </section>
  )
}
