import { demo } from '@/content/demo'
import { DemoForm } from '@/components/ui/DemoForm'
import './Demo.css'

/** Demo request (mockup d6): copy on one side, the form in a card on the other from 768 px. */
export function Demo() {
  return (
    <section className="amb-demo" id="demo" aria-labelledby="amb-demo-h">
      <div className="amb-demo-dw">
        <div className="amb-demo-head">
          <h2 id="amb-demo-h" className="amb-h2 amb-rv">
            {demo.heading}
          </h2>
          <p className="amb-lead amb-demo-lead amb-rv amb-d1">{demo.lead}</p>
          <ul className="amb-demo-facts amb-rv amb-d2">
            {demo.facts.map((fact) => (
              <li key={fact}>
                <svg className="amb-i" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div className="amb-demo-side">
          <div className="amb-demo-panel amb-rv amb-d2">
            <div className="amb-bas-anchor" data-bas-anchor="r6-demo" aria-hidden="true" />
            <DemoForm />
          </div>
        </div>
      </div>
    </section>
  )
}
