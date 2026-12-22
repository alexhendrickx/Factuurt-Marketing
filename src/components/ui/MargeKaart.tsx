import { eur, procentHeel, voorbeeldJob as j } from '@/content/voorbeeldJob'
import { MargeStage } from './MargeStage'
import './MargeKaart.css'

const T = j.labels

/** A count-up number: the final value is the server text, `MotionRoot`-style `data-count` drives the rest. */
function Count({ value, dec, dur }: { value: number; dec: number; dur: number }) {
  return (
    <span data-count={value} data-dec={dec || undefined} data-dur={dur} data-done="1">
      {dec ? eur(value).replace(/^€\s/, '') : procentHeel(value)}
    </span>
  )
}

function Rij({ op, label, detail, waarde }: { op: string; label: string; detail: string; waarde: number }) {
  return (
    <div className="mk-srow">
      <span className="mk-op" aria-hidden="true">
        {op}
      </span>
      <span className="mk-lab">
        {label}
        <small>{detail}</small>
      </span>
      <span className="mk-v">{eur(waarde)}</span>
    </div>
  )
}

/**
 * `kort`: a small white card beside the hero phones from 1024 px (D2, D-023). Static, no Bas anchor
 * (MargeStage cues the first `data-bas-anchor="marge"` on the page) and no count-up. The caller
 * hides it from screen readers: the hero phone's alt text already names the same numbers.
 */
function KortKaart() {
  return (
    <div className="amb-mk amb-mk-kort amb-num">
      <p className="mk-kt">{T.kortTitel}</p>
      <p className="mk-kr">
        <span>{T.gefactureerd}</span>
        <span>{eur(j.gefactureerd)}</span>
      </p>
      <p className="mk-kr">
        <span>{T.kosten}</span>
        <span>− {eur(j.arbeid + j.materiaal)}</span>
      </p>
      <p className="mk-ktot">
        <span className="mk-kpc">{procentHeel(j.pct)}&nbsp;%</span>
        <b>{eur(j.marge)}</b>
      </p>
    </div>
  )
}

/**
 * The margin sum of the example job (D-021): invoiced minus hours and material, then the margin
 * strip. Rows and strip build up when MargeStage adds `.is-go`; Bas stands in the strip.
 */
export function MargeKaart({ vorm = 'som' }: { vorm?: 'som' | 'kort' }) {
  if (vorm === 'kort') return <KortKaart />
  return (
    <MargeStage className="amb-mk amb-mk-som amb-num">
      <div className="mk-ledger" role="group" aria-label={T.groepLabel}>
        <Rij op="" label={T.gefactureerd} detail={T.gefactureerdDetail} waarde={j.gefactureerd} />
        <Rij op="−" label={T.arbeid} detail={T.arbeidDetail} waarde={j.arbeid} />
        <Rij op="−" label={T.materiaal} detail={T.materiaalDetail} waarde={j.materiaal} />
      </div>
      <div className="mk-strip" aria-hidden="true">
        <span className="mk-sl">{T.marge}</span>
        <span className="mk-sv">
          <span className="mk-big">
            <span className="mk-eu">€</span>
            <Count value={j.marge} dec={2} dur={1200} />
          </span>
          <span className="mk-pc">
            <Count value={Math.round(j.pct)} dec={0} dur={1200} />
            &nbsp;%
          </span>
        </span>
        <div className="mk-bas" data-bas-anchor="marge" />
      </div>
    </MargeStage>
  )
}
