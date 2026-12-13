import type { StartContent } from '@/content/start'

interface VisualProps {
  content: StartContent
  /** Adds `.on`: the visual plays its animation. */
  on: boolean
}

const fx = (name: string, on: boolean) => `amb-start-fx ${name}${on ? ' on' : ''}`

const CHECK = <path d="m5 12.5 4.5 4.5L19 7.5" />

/** Step 1: the demo form card. `tabIndex={-1}` keeps the decorative twin in the sticky stage out of the tab order. */
export function FormVisual({ content, on, tabIndex }: VisualProps & { tabIndex?: number }) {
  const { form } = content
  return (
    <div className={fx('f1', on)}>
      <div className="amb-start-fm">
        <div className="amb-start-fmi">
          <div className="amb-start-fm-h">
            <b>{form.title}</b>
            <span className="amb-start-tm">
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <circle cx="20" cy="20" r="16" className="bg" />
                <circle cx="20" cy="20" r="16" className="arc" pathLength="100" />
              </svg>
              <em>{form.timer}</em>
            </span>
          </div>
          <a className="amb-start-go" href={form.href} tabIndex={tabIndex}>
            {form.cta}
          </a>
        </div>
      </div>
    </div>
  )
}

/** Step 2: the phone that rings. */
export function CallVisual({ content, on }: VisualProps) {
  const { call } = content
  return (
    <div className={fx('f2', on)}>
      <div className="amb-start-ringbox">
        <div className="amb-start-ph-d">
          <div className="pf">
            <div className="scr call">
              <span className="inc">{call.incoming}</span>
              <div className="av">
                <i className="w w1" />
                <i className="w w2" />
                <i className="w w3" />
                <b>{call.initial}</b>
              </div>
              <strong>{call.name}</strong>
              <span className="sub">{call.sub}</span>
              <div className="act">
                <span className="no">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </span>
                <span className="yes">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 5c0 8 6 14 14 14l1-4-4-2-2 2c-2-1-4-3-5-5l2-2-2-4z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="amb-start-pill">{call.pill}</p>
    </div>
  )
}

/** Step 3: the visitor's own latest offerte on a monitor. */
export function OfferteVisual({ content, on }: VisualProps) {
  const o = content.offerte
  return (
    <div className={fx('f3', on)}>
      <div className="amb-start-mon">
        <div className="mon-bar">
          <i />
          <i />
          <i />
          <span>{o.monitorTitle}</span>
        </div>
        <div className="mon-b">
          <div className="sb">
            <i />
            <i className="a" />
            <i />
            <i />
          </div>
          <div className="doc">
            <div className="sh" aria-hidden="true">
              <div className="sh-in">
                <div className="sh-top">
                  <div className="sh-firm">
                    <b>{o.firm}</b>
                    <small>{o.address}</small>
                  </div>
                  <div className="sh-kind">
                    <b>{o.kind}</b>
                    <span className="sh-vb">{o.voorbeeld}</span>
                  </div>
                </div>
                <div className="sh-th">
                  <span>{o.thDescription}</span>
                  <span>{o.thTotal}</span>
                </div>
                {o.rows.map((row) => (
                  <div className="sh-r" key={row.label}>
                    <span>{row.label}</span>
                    <b>{row.amount}</b>
                  </div>
                ))}
                <div className="sh-tot">
                  <span>{o.totalLabel}</span>
                  <b>{o.total}</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="amb-start-stand" />
    </div>
  )
}

/** Step 4: the first werkbon. `showVoorbeeld` adds the "Voorbeeld" label (desktop stage only, as in the mockup). */
export function WerkbonVisual({ content, on, showVoorbeeld }: VisualProps & { showVoorbeeld: boolean }) {
  const w = content.werkbon
  return (
    <div className={fx('f4', on)}>
      <div className="amb-start-ph4">
        <div className="amb-start-ph-d" aria-hidden="true">
          <div className="pf">
            <div className="scr">
              <div className="ap">
                {w.title}
                {showVoorbeeld && <small>{w.voorbeeld}</small>}
              </div>
              <div className="fl">
                <span>
                  <small>{w.hoursLabel}</small>
                  <b className="hrs">{w.hours}</b>
                </span>
                <span className="ph3">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className="fl">
                <span>{w.checklist}</span>
                <span className="checks">
                  {[0, 1, 2].map((i) => (
                    <svg key={i} className="ck" viewBox="0 0 24 24" aria-hidden="true">
                      {CHECK}
                    </svg>
                  ))}
                </span>
              </div>
              <div className="pad">
                <small>{w.sign}</small>
                <svg className="sig-s" viewBox="0 0 240 34" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    pathLength="1"
                    d="M8 26c8-18 16-22 18-14s-8 16-2 12 10-14 16-12-4 14 4 10 8-8 14-6 2 6 10 4 14-10 20-6 6 4 14 2"
                  />
                </svg>
              </div>
              <div className="go-tap">{w.finish}</div>
            </div>
          </div>
        </div>
        <span className="amb-start-badge">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {CHECK}
          </svg>
          {w.badge}
        </span>
      </div>
    </div>
  )
}
