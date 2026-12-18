import { voorbeeldWerf as w } from '@/content/voorbeeldWerf'
import './WerkbonGsm.css'

const L = w.labels
const wb = w.werkbon
const CHECK = <path d="m5 12.5 4.5 4.5L19 7.5" />

/**
 * The werkbon of the example werf as the field view on a phone (variant o7). Decorative: the
 * calling section sets aria-hidden. Type is in container units, so it scales with the device.
 * The paper version of the same werkbon is `Document kind="werkbon"` (Hoe).
 */
export function WerkbonGsm() {
  return (
    <div className="amb-gsm">
      <div className="amb-gsm-scr">
        <div className="amb-gsm-sc">
          <div className="amb-gsm-nt">
            <span>{L.klok}</span>
          </div>
          <div className="amb-gsm-bar">
            <h4>{wb.titel}</h4>
            <span className="amb-gsm-st">
              <svg className="amb-gsm-ck" viewBox="0 0 24 24" aria-hidden="true">
                {CHECK}
              </svg>
              {wb.status}
            </span>
          </div>
          <div className="amb-gsm-meta">
            <i>{L.werkbonnr}</i>
            <b>{wb.nr}</b>
            <i>{L.datum}</i>
            <b>{wb.datum}</b>
            <i>{L.technicus}</i>
            <b>{wb.technicus}</b>
          </div>
          <div className="amb-gsm-kl">
            <small>{L.klant}</small>
            <b>{w.klant.naam}</b>
            <span>{w.klant.adres}</span>
          </div>
          <span className="amb-gsm-lb">{L.uren}</span>
          <div className="amb-gsm-tb">
            <div className="amb-gsm-r amb-gsm-h">
              <span>{L.datumKop}</span>
              <span>{L.start}</span>
              <span>{L.einde}</span>
              <span>{L.duur}</span>
            </div>
            {wb.tijdRijen.map((r) => (
              <div key={r.datum} className="amb-gsm-r">
                <span>{r.datum}</span>
                <span>{r.start}</span>
                <span>{r.einde}</span>
                <span>{r.uren}&nbsp;u</span>
              </div>
            ))}
          </div>
          <div className="amb-gsm-tot">
            <b>{wb.uren}&nbsp;u</b>
            <em>{wb.dagenRegel}</em>
          </div>
          <span className="amb-gsm-lb">{L.materialen}</span>
          <ul className="amb-gsm-ls">
            {wb.materialen.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <span className="amb-gsm-lb">{L.taken}</span>
          <ul className="amb-gsm-tk">
            {wb.taken.map((t) => (
              <li key={t.omschrijving}>
                <svg className="amb-gsm-ck" viewBox="0 0 24 24" aria-hidden="true">
                  {CHECK}
                </svg>
                <span>{t.omschrijving}</span>
                <i>{t.datum}</i>
              </li>
            ))}
          </ul>
          <span className="amb-gsm-lb">{L.ondertekend}</span>
          <div className="amb-gsm-sgn">
            <svg className="amb-gsm-sg" viewBox="0 0 240 34" preserveAspectRatio="none" aria-hidden="true">
              <path
                pathLength="1"
                d="M8 26c8-18 16-22 18-14s-8 16-2 12 10-14 16-12-4 14 4 10 8-8 14-6 2 6 10 4 14-10 20-6 6 4 14 2"
              />
            </svg>
            <div className="amb-gsm-ln" />
            <small>{w.klant.naam}</small>
          </div>
          <div className="amb-gsm-home" />
        </div>
      </div>
    </div>
  )
}
