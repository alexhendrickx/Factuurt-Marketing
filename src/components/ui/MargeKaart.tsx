import type { CSSProperties } from 'react'
import { eurHeel, procent, voorbeeldWerf as w } from '@/content/voorbeeldWerf'
import { MargeStage } from './MargeStage'
import './MargeKaart.css'

const M = w.marge
const T = w.margeLabels

export interface MargeKaartProps {
  /** `hero`: the small card next to the hero factuur. `som`: the calculation with the plan bar. */
  variant: 'hero' | 'som'
}

/** A count-up number: the final value is the server text, `MotionRoot`-style `data-count` drives the rest. */
function Count({ value, dec = 0, dur }: { value: number; dec?: number; dur: number }) {
  return (
    <span data-count={value} data-dec={dec || undefined} data-dur={dur} data-done="1">
      {dec ? procent(value) : eurHeel(value)}
    </span>
  )
}

export function MargeKaart({ variant }: MargeKaartProps) {
  return variant === 'hero' ? <HeroKaart /> : <SomKaart />
}

function HeroKaart() {
  return (
    <div className="amb-mk amb-mk-hero" aria-hidden="true">
      <div className="mk-mh">
        <span className="mk-ml">{T.heroTitel}</span>
        <span className="amb-tag">{T.voorbeeld}</span>
      </div>
      <p className="mk-mv">
        €{' '}
        <Count value={M.marge} dur={800} />
      </p>
      <p className="mk-mp">{T.heroOnder}</p>
    </div>
  )
}

function Rij({ op, label, detail, waarde }: { op: string; label: string; detail?: string; waarde: number }) {
  return (
    <div className="mk-srow">
      <span className="mk-op" aria-hidden="true">
        {op}
      </span>
      <span className="mk-lab">
        {label}
        {detail && <small>{detail}</small>}
      </span>
      <span className="mk-v">
        <span className="mk-eu">€</span>
        {eurHeel(waarde)}
      </span>
    </div>
  )
}

function SomKaart() {
  const [kosten, meer, marge, gepland] = T.legenda
  return (
    <MargeStage className="amb-mk amb-mk-som amb-num">
      <div className="mk-ledger" role="group" aria-label={T.groepLabel}>
        <Rij op="" label={T.gefactureerd} waarde={M.gefactureerd} />
        <Rij op="−" label={T.arbeid} detail={T.arbeidDetail} waarde={M.arbeid} />
        <Rij op="−" label={T.materiaal} waarde={M.materiaal} />
      </div>
      <div className="mk-strip">
        <span className="mk-sl">{T.marge}</span>
        <span className="mk-sv">
          <span className="mk-big">
            <span className="mk-eu">€</span>
            <Count value={M.marge} dur={1200} />
          </span>
          <span className="mk-pc">
            <Count value={Math.round(M.pct * 10) / 10} dec={1} dur={1200} />
            &nbsp;%
          </span>
        </span>
        <div className="mk-bas" data-bas-anchor="marge" />
      </div>
      <div className="mk-plan">
        <div className="mk-track" role="img" aria-label={T.balkLabel}>
          <div className="mk-clip">
            <div className="mk-f" style={{ '--w': `${M.geplandeKostenAandeel}%` } as CSSProperties} />
            <div
              className="mk-o"
              style={{ '--l': `${M.geplandeKostenAandeel}%`, '--w': `${M.extraKostenAandeel}%` } as CSSProperties}
            />
          </div>
          <div className="mk-mk" style={{ '--l': `${M.geplandeKostenAandeel}%` } as CSSProperties} />
        </div>
        <ul className="mk-key" aria-hidden="true">
          <li><i className="mk-k-kosten" />{kosten}</li>
          <li><i className="mk-k-meer" />{meer}</li>
          <li><i className="mk-k-marge" />{marge}</li>
          <li><i className="mk-dash" />{gepland}</li>
        </ul>
        <p className="mk-note">
          <b>{T.notaKlant}</b>
          {T.notaTekst}
        </p>
      </div>
    </MargeStage>
  )
}
