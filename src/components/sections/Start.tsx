import { boodschap } from '@/content/boodschap'
import './Start.css'

/** Zo start je (D2 with the D1 steps, D-023): three steps above the demo form, from 1024 px only. */
export function Start() {
  const { titel, stappen } = boodschap.start
  return (
    <section className="amb-start amb-dt" id="start" aria-labelledby="amb-start-h">
      <div className="amb-wrap">
        <h2 id="amb-start-h" className="amb-rv">
          {titel}
        </h2>
        <ol className="amb-start-list amb-rv amb-d1">
          {stappen.map((s, i) => (
            <li key={s.titel}>
              <span className="amb-start-n amb-num" aria-hidden="true">
                {i + 1}
              </span>
              <b>{s.titel}</b>
              <span>{s.tekst}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
