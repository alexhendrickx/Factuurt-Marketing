import type { ReactNode } from 'react'
import { proof, type ProofIcon } from '@/content/proof'
import './Proof.css'

const ICONS: Record<ProofIcon, ReactNode> = {
  pin: (
    <>
      <path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  offline: (
    <>
      <path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" />
      <path d="M12 20h.01" />
      <path d="M3 3l18 18" />
    </>
  ),
  import: (
    <>
      <path d="M12 3v12m0 0-4-4m4 4 4-4" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </>
  ),
  document: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
}

const DELAYS = ['amb-d1', 'amb-d2', 'amb-d3', 'amb-d4']

export function Proof() {
  return (
    <section className="amb-proof" aria-label={proof.ariaLabel}>
      <div className="amb-wrap">
        <ul>
          {proof.items.map((item, i) => (
            <li key={item.icon} className={`amb-rv ${DELAYS[i] ?? ''}`.trim()}>
              <span className="amb-proof-ico">
                <svg className="amb-i" viewBox="0 0 24 24" aria-hidden="true">
                  {ICONS[item.icon]}
                </svg>
              </span>
              {item.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
