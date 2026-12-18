import { faq } from '@/content/faq'
import './Faq.css'

export function Faq() {
  return (
    <section className="amb-faq" id="vragen">
      <div className="amb-wrap amb-faq-grid">
        <h2 className="amb-rv">{faq.heading}</h2>
        <div className="amb-rv amb-d1">
          {faq.entries.map((entry) => (
            <details key={entry.question}>
              <summary>
                {entry.question}
                <span className="amb-faq-pm">
                  <svg className="amb-i" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p>{entry.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
