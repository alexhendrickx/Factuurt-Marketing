import { hoe } from '@/content/hoe'
import type { DocumentKind } from '@/content/voorbeeldWerf'
import { Document, type DocCrop } from '@/components/ui/Document'
import { HoeTracker } from './HoeTracker'
import './Hoe.css'

/** Phone and tablet crop per sheet (owner-approved: werkbon and factuur show head and first rows, then fade). */
const CROP: Partial<Record<DocumentKind, DocCrop>> = {
  werkbon: { phone: { height: 360, fade: 78 } },
  factuur: { phone: { height: 360, fade: 78 }, tablet: { height: 440, fade: 80 } },
}

export function Hoe() {
  return (
    <section className="amb-hoe" id="hoe">
      <div className="amb-wrap">
        <h2 className="amb-rv">{hoe.titel}</h2>
        <p className="amb-lead amb-rv amb-d1">{hoe.lead}</p>
        <span className="amb-hoe-vb">{hoe.voorbeeld}</span>
        <HoeTracker className="amb-hoe-cols">
          <ol className="amb-hoe-steps">
            {hoe.stappen.map((s) => (
              <li key={s.nr} className="amb-hoe-step" data-hoe-step>
                <div className="amb-hoe-in">
                  <span className="amb-hoe-n amb-num">{s.nr}</span>
                  <h3>{s.titel}</h3>
                  <p className="amb-hoe-t">{s.tekst}</p>
                  <p className="amb-hoe-carry">{s.mee}</p>
                  <div className="amb-hoe-ph" aria-hidden="true">
                    <Document kind={s.doc} crop={CROP[s.doc]} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="amb-hoe-stagecol" aria-hidden="true">
            <div className="amb-hoe-stage">
              <div className="amb-hoe-bas" data-bas-anchor="r6-hoe" aria-hidden="true" />
              <div className="amb-hoe-pile">
                {hoe.stappen.map((s) => (
                  <Document key={s.doc} kind={s.doc} />
                ))}
              </div>
            </div>
          </div>
        </HoeTracker>
      </div>
    </section>
  )
}
