import type { ReactNode } from 'react'
import { werf, type WerfIcon } from '@/content/werf'
import { Document } from '@/components/ui/Document'
import './Werf.css'

/** Short peek of the offerte on phone and tablet (the full sheet already appeared in Hoe). */
const CROP = { phone: { height: 300, fade: 70 }, tablet: { height: 420, fade: 72 } }

const ICONS: Record<WerfIcon, ReactNode> = {
  werkbon: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
      <circle cx="12" cy="10" r="3.2" />
      <path d="M12 8.4V10l1 .8" />
    </>
  ),
  bereik: (
    <>
      <path d="M2.5 9a15 15 0 0 1 4-2.6M21.5 9a15 15 0 0 0-8-3.9M5.5 12.5a10 10 0 0 1 3.2-2M18.5 12.5a10 10 0 0 0-4-2.3M9 16a5 5 0 0 1 6 0" />
      <circle cx="12" cy="19" r=".8" fill="currentColor" />
      <path d="M3 3l18 18" />
    </>
  ),
  ploeg: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <circle cx="17.5" cy="9" r="2.5" />
      <path d="M17 14.2a5.2 5.2 0 0 1 4.5 5.3" />
    </>
  ),
  onderaannemers: (
    <>
      <rect x="3" y="4" width="8" height="6" rx="1.5" />
      <rect x="13" y="14" width="8" height="6" rx="1.5" />
      <path d="M7 10v4a2 2 0 0 0 2 2h4M11 7h2a2 2 0 0 1 2 2v5" />
    </>
  ),
}

export function Werf() {
  return (
    <section className="amb-werf" id="werf">
      <div className="amb-wrap">
        <h2 className="amb-rv">{werf.titel}</h2>
        <span className="amb-werf-vb">{werf.voorbeeld}</span>
        <div className="amb-werf-main">
          <div className="amb-werf-items">
            {werf.items.map((it) => (
              <div key={it.icon} className="amb-werf-it amb-rv">
                <div className="amb-werf-ic">
                  <svg className="amb-i" viewBox="0 0 24 24" aria-hidden="true">
                    {ICONS[it.icon]}
                  </svg>
                </div>
                <div>
                  <h3>{it.titel}</h3>
                  <p>{it.tekst}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="amb-werf-doc amb-rv amb-d1" aria-hidden="true">
            <div className="amb-werf-bas" data-bas-anchor="r6-werf" aria-hidden="true" />
            <Document kind="offerte" compact crop={CROP} />
          </div>
        </div>
      </div>
    </section>
  )
}
