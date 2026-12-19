import type { ReactNode } from 'react'
import { boodschap, type FeitIcoon } from '@/content/boodschap'
import './Feiten.css'

const ICOON: Record<FeitIcoon, ReactNode> = {
  belgie: (
    <>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  offline: <path d="M2 8.8a15 15 0 0 1 20 0M5 12.6a10 10 0 0 1 14 0M8.5 16.4a5 5 0 0 1 7 0M3 3l18 18" />,
  herinnering: <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" />,
  kbo: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
}

/** Fact strip under the hero (D2 with the D1 strip, D-023). From 1024 px only; four short facts with an icon. */
export function Feiten() {
  return (
    <section className="amb-feiten amb-dt" aria-label={boodschap.feitenLabel}>
      <ul className="amb-wrap amb-feiten-list">
        {boodschap.feiten.map((f) => (
          <li key={f.titel}>
            <svg className="amb-i" viewBox="0 0 24 24" aria-hidden="true">
              {ICOON[f.icoon]}
            </svg>
            <span>
              <b>{f.titel}</b>
              <span>{f.tekst}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
