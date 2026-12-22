import type { Rol } from '@/content/boodschap'
import './RollenTabel.css'

export interface RollenTabelProps {
  /** Table caption, read by screen readers ("Wie ziet wat"). */
  label: string
  kop: { zaakvoerder: string; medewerker: string }
  rollen: readonly Rol[]
  className?: string
}

/**
 * Who sees what (D2, D-023): a real table, one row per thing, a column per role. A limited answer
 * for the employee shows muted. Copy and the BLUEPRINT row behind each line: content/boodschap.ts.
 */
export function RollenTabel({ label, kop, rollen, className }: RollenTabelProps) {
  return (
    <div className={['amb-rollen', className].filter(Boolean).join(' ')}>
      <table>
        <caption className="amb-sr">{label}</caption>
        <thead>
          <tr>
            <td />
            <th scope="col">{kop.zaakvoerder}</th>
            <th scope="col">{kop.medewerker}</th>
          </tr>
        </thead>
        <tbody>
          {rollen.map((r) => (
            <tr key={r.wat}>
              <th scope="row">{r.wat}</th>
              <td className="amb-rollen-ja">{r.zaakvoerder}</td>
              <td className={r.medewerkerBeperkt ? 'amb-rollen-nee' : 'amb-rollen-ja'}>{r.medewerker}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
