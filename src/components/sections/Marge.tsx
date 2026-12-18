import { marge } from '@/content/marge'
import { MargeKaart } from '@/components/ui/MargeKaart'
import './Marge.css'

export function Marge() {
  return (
    <section className="amb-marge amb-on-dark" id="marge">
      <div className="amb-wrap">
        <div className="amb-marge-head amb-rv">
          <h2>{marge.titel}</h2>
          <p className="amb-lead">{marge.lead}</p>
        </div>
        <div className="amb-marge-vlabel amb-rv">
          <b>{marge.voorbeeld}</b>
          {marge.project}
        </div>
        <MargeKaart variant="som" />
        <p className="amb-marge-under amb-rv">{marge.onder}</p>
      </div>
    </section>
  )
}
