import { start } from '@/content/start'
import { StartSteps } from './StartSteps'
import './Start.css'

export function Start() {
  return (
    <section className="amb-start" id="voorwie">
      <div className="amb-wrap">
        <div className="amb-start-who amb-rv">
          <h2>{start.heading}</h2>
          <p>{start.lead}</p>
        </div>
        <h3 className="amb-start-zs amb-rv">{start.stepsHeading}</h3>
        <StartSteps content={start} />
        <a className="amb-start-link" href={start.link.href}>
          {start.link.label} <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  )
}
