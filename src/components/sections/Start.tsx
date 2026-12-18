import type { ReactNode } from 'react'
import { start, type StartIcon } from '@/content/start'
import './Start.css'

const ICONS: Record<StartIcon, ReactNode> = {
  formulier: (
    <>
      <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
      <path d="M8 9h8M8 13h8M8 17h4" />
    </>
  ),
  bellen: <path d="M5 5c0 8 6 14 14 14l1-4-4-2-2 2c-2-1-4-3-5-5l2-2-2-4z" />,
  scherm: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  gsm: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="m9.5 12.5 2 2 3.5-4" />
    </>
  ),
}

const DELAYS = ['', 'amb-d1', 'amb-d2', 'amb-d3']

/** Voor wie + zo start je (variant s7): who it is for, then four static steps to the first werkbon. */
export function Start() {
  return (
    <section className="amb-start" id="voorwie">
      <div className="amb-wrap">
        <div className="amb-start-who amb-rv">
          <h2>{start.heading}</h2>
          <p>{start.lead}</p>
        </div>
        <h3 className="amb-start-zs amb-rv">{start.stepsHeading}</h3>
        <ol className="amb-start-row">
          {start.steps.map((step, i) => (
            <li key={step.title} className={`amb-start-st amb-rv ${DELAYS[i]}`.trim()}>
              <span className="amb-start-ic">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {ICONS[step.icon]}
                </svg>
              </span>
              <span className="amb-start-n amb-num">{i + 1}</span>
              <p>
                {step.title}
                {step.note && <small>{step.note}</small>}
              </p>
            </li>
          ))}
        </ol>
        <a className="amb-start-link" href={start.link.href}>
          {start.link.label} <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  )
}
