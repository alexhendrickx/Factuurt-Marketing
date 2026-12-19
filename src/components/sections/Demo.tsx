import { demo } from '@/content/demo'
import { DemoForm } from '@/components/ui/DemoForm'
import './Demo.css'

/** Demo request (variant d8): heading and a three-point timeline on one side, the form in a card on the other from 768 px. */
export function Demo() {
  return (
    <section className="amb-demo" id="demo" aria-labelledby="amb-demo-h">
      {/* Bio links already posted on Instagram, TikTok, YouTube and LinkedIn end in #beta (growth POSTS-NL.md). */}
      <span id="beta" aria-hidden="true" />
      <div className="amb-demo-dw">
        <div className="amb-demo-head">
          <h2 id="amb-demo-h" className="amb-h2 amb-rv">
            {demo.heading}
          </h2>
          <ol className="amb-demo-tl amb-rv amb-d1" aria-label={demo.timelineLabel}>
            {demo.timeline.map((point) => (
              <li key={point}>
                <span className="amb-demo-dot" aria-hidden="true" />
                <b>{point}</b>
              </li>
            ))}
          </ol>
          <p className="amb-lead amb-demo-lead">{demo.lead}</p>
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
