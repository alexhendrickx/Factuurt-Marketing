import { marge } from '@/content/marge'
import { MargeKaart } from '@/components/ui/MargeKaart'
import './Marge.css'

/** Marge (D-021): how the hero's margin comes about, on the green band. */
export function Marge() {
  return (
    <section className="amb-marge amb-on-dark" id="marge">
      <div className="amb-wrap">
        <div className="amb-marge-head amb-rv">
          <h2>{marge.titel}</h2>
          <p className="amb-lead">{marge.lead}</p>
        </div>
        <MargeKaart />
        <p className="amb-marge-under amb-rv">
          <svg className="amb-i" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          {marge.onder}
        </p>
      </div>
    </section>
  )
}
