'use client'
import { useRef, useState, type FormEvent } from 'react'
import { demo } from '@/content/demo'
import { demoMailto } from '@/lib/demoMailto'
import { demoSchema } from '@/lib/demoSchema'
import { cleanUtm } from '@/lib/utm'
import './DemoForm.css'

type Status = 'idle' | 'sending' | 'done' | 'failed'
type Field = 'naam' | 'gsm' | 'email' | 'grootte' | 'consent'

/**
 * The one demo-request form (D-007, mockup d6). Validation runs on the shared `demoSchema`,
 * the submit goes to `/api/demo` (mail only, D-001). Rendered inside the Demo section;
 * the section owns the split layout, this component owns the fields.
 */
export interface DemoFormProps {
  /** `pairs` (default): two fields per row from 1200 px, as d6. `stack`: one column at every width. */
  layout?: 'pairs' | 'stack'
}

export function DemoForm({ layout = 'pairs' }: DemoFormProps) {
  const f = demo.form
  const [status, setStatus] = useState<Status>('idle')
  const [bad, setBad] = useState<Set<Field>>(new Set())
  const [mailto, setMailto] = useState(f.failedHref)
  const doneRef = useRef<HTMLDivElement>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    const data = new FormData(form)
    const payload = {
      naam: String(data.get('naam') ?? ''),
      bedrijf: String(data.get('bedrijf') ?? ''),
      gsm: String(data.get('gsm') ?? ''),
      email: String(data.get('email') ?? ''),
      grootte: String(data.get('grootte') ?? ''),
      bron: String(data.get('bron') ?? ''),
      consent: data.get('consent') === 'on',
      website: String(data.get('website') ?? ''),
      ...cleanUtm(Object.fromEntries(new URLSearchParams(window.location.search))),
    }
    const parsed = demoSchema.safeParse(payload)
    if (!parsed.success) {
      const next = new Set<Field>()
      for (const issue of parsed.error.issues) next.add(issue.path[0] as Field)
      setBad(next)
      const first = form.querySelector<HTMLInputElement>(
        ['naam', 'gsm', 'email', 'grootte', 'consent']
          .filter((n) => next.has(n as Field))
          .map((n) => `[name="${n}"]`)
          .join(',') || 'input',
      )
      first?.focus()
      return
    }
    setBad(new Set())
    setStatus('sending')
    try {
      const res = await fetch('/api/demo', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('done')
      requestAnimationFrame(() => doneRef.current?.focus())
    } catch {
      setMailto(demoMailto(payload))
      setStatus('failed')
    }
  }

  const clear = (name: Field) =>
    bad.has(name) &&
    setBad((s) => {
      const n = new Set(s)
      n.delete(name)
      return n
    })

  if (status === 'done') {
    return (
      <div className="amb-demoform-done" role="status" tabIndex={-1} ref={doneRef}>
        <svg className="amb-i" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M7.5 12.5l3 3 6-6.5" />
        </svg>
        <p>{demo.done}</p>
      </div>
    )
  }

  return (
    <form className="amb-demoform" data-layout={layout} noValidate onSubmit={onSubmit} aria-label={f.ariaLabel}>
      <div className="amb-demoform-pair">
        <div className="amb-demoform-f">
          <label htmlFor="demo-naam">{f.naam}</label>
          <input id="demo-naam" name="naam" type="text" autoComplete="name" required aria-invalid={bad.has('naam')} onInput={() => clear('naam')} />
        </div>
        <div className="amb-demoform-f">
          <label htmlFor="demo-bedrijf">{f.bedrijf}</label>
          <input id="demo-bedrijf" name="bedrijf" type="text" autoComplete="organization" />
        </div>
      </div>
      <div className="amb-demoform-pair">
        <div className="amb-demoform-f">
          <label htmlFor="demo-gsm">{f.gsm}</label>
          <input id="demo-gsm" name="gsm" type="tel" autoComplete="tel" inputMode="tel" required aria-invalid={bad.has('gsm')} onInput={() => clear('gsm')} />
        </div>
        <div className="amb-demoform-f">
          <label htmlFor="demo-email">{f.email}</label>
          <input id="demo-email" name="email" type="email" autoComplete="email" required aria-invalid={bad.has('email')} onInput={() => clear('email')} />
        </div>
      </div>
      <fieldset className="amb-demoform-f">
        <legend>{f.sizeLegend}</legend>
        <div className={`amb-demoform-opts${bad.has('grootte') ? ' amb-demoform-bad' : ''}`}>
          {f.sizeOptions.map((o) => (
            <label key={o.value}>
              <input type="radio" name="grootte" value={o.value} required onChange={() => clear('grootte')} />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="amb-demoform-f">
        <label htmlFor="demo-bron">{f.bronLabel}</label>
        <span className="amb-demoform-select">
          <select id="demo-bron" name="bron" defaultValue="">
            <option value="">{f.bronPlaceholder}</option>
            {f.bronOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </span>
      </div>
      <div className={`amb-demoform-check${bad.has('consent') ? ' amb-demoform-bad' : ''}`}>
        <input id="demo-ok" name="consent" type="checkbox" required aria-invalid={bad.has('consent')} onChange={() => clear('consent')} />
        <label htmlFor="demo-ok">
          {f.consentBefore} <a href={f.consentHref}>{f.consentLinkLabel}</a>
        </label>
      </div>
      <div className="amb-demoform-hp" aria-hidden="true">
        <label htmlFor="demo-website">{f.honeypotLabel}</label>
        <input id="demo-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {bad.size > 0 && (
        <p className="amb-demoform-err" role="alert">
          {f.invalid}
        </p>
      )}
      {status === 'failed' && (
        <p className="amb-demoform-err" role="alert">
          {f.failed} <a href={mailto}>{f.failedLinkLabel}</a>.
        </p>
      )}
      <button className="amb-btn amb-btn-green" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? f.submitting : f.submit}
      </button>
      <p className="amb-demoform-boek">
        {f.accountantBefore} <a href={f.accountantHref}>{f.accountantLinkLabel}</a>
      </p>
    </form>
  )
}
