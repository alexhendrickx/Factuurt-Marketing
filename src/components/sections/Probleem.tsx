import { probleem } from '@/content/probleem'
import { LekKaart } from '@/components/ui/LekKaart'
import './Probleem.css'

const ROW_DELAYS = ['amb-d1', 'amb-d2', 'amb-d3']

export function Probleem() {
  return (
    <section className="amb-probleem" id="probleem">
      <div className="amb-wrap amb-probleem-zig">
        <div>
          <h2 className="amb-rv">{probleem.heading}</h2>
          <p className="amb-lead amb-rv amb-d1 amb-probleem-lead">{probleem.lead}</p>
          <ul className="amb-probleem-rows">
            {probleem.rows.map((row, i) => (
              <li key={row.title} className={`amb-rv ${ROW_DELAYS[i] ?? ''}`.trim()}>
                <h3>{row.title}</h3>
                <p>{row.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <LekKaart card={probleem.card} />
      </div>
    </section>
  )
}
