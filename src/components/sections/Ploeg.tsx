import type { ReactNode } from 'react'
import { ploeg, type PloegPunt } from '@/content/ploeg'
import { boodschap } from '@/content/boodschap'
import { RollenTabel } from '@/components/ui/RollenTabel'
import './Ploeg.css'

const ICOON: Record<PloegPunt['icoon'], ReactNode> = {
  gsm: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <path d="M10 18h4" />
    </>
  ),
  ploeg: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0M16 4a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6" />
    </>
  ),
  documenten: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
}

/**
 * Voor de baas én de ploeg. Below 1024 px (D-021): three points with an icon, a list on the phone,
 * three columns from 768 px. From 1024 px (D2, D-023): a lead and the roles table.
 */
export function Ploeg() {
  return (
    <section className="amb-ploeg" id="ploeg">
      <div className="amb-wrap">
        <h2 className="amb-rv">{ploeg.titel}</h2>
        <p className="amb-lead amb-rv amb-d1 amb-ploeg-lead amb-dt">{boodschap.rollenLead}</p>
        <RollenTabel
          className="amb-rv amb-d2 amb-ploeg-tabel amb-dt"
          label={boodschap.rollenLabel}
          kop={boodschap.rollenKop}
          rollen={boodschap.rollen}
        />
        <ul className="amb-ploeg-list amb-rv amb-d1 amb-mb">
          {ploeg.punten.map((p) => (
            <li key={p.titel}>
              <span className="amb-ploeg-ic">
                <svg className="amb-i" viewBox="0 0 24 24" aria-hidden="true">
                  {ICOON[p.icoon]}
                </svg>
              </span>
              <div>
                <b>{p.titel}</b>
                <span>{p.tekst}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
