'use client'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/cn'
import { SectionShell } from '@/components/ui/SectionShell'
import { beta, type BetaType } from '@/content/beta'
import { betaSchema } from '@/lib/betaSchema'
import { UTM_KEYS, cleanUtm, type Utm } from '@/lib/utm'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const STORAGE_KEY = 'beta_utm'

/** UTM uit de URL (heeft voorrang) of uit sessionStorage; bewaart wat gevonden is. */
function readUtm(): Utm {
  let fromUrl: Utm = {}
  try {
    const params = new URLSearchParams(window.location.search)
    fromUrl = cleanUtm(Object.fromEntries(UTM_KEYS.map((k) => [k, params.get(k)])))
  } catch {
    // geen URL-toegang: negeren
  }
  try {
    if (Object.keys(fromUrl).length > 0) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fromUrl))
      return fromUrl
    }
    const stored = sessionStorage.getItem(STORAGE_KEY)
    return stored ? cleanUtm(JSON.parse(stored) as Record<string, unknown>) : {}
  } catch {
    return fromUrl
  }
}

const fieldBase = cn(
  'w-full min-h-[48px] rounded-lg border border-ink/15 bg-surface px-4 py-3 text-base text-ink',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary',
)

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1 text-sm text-error">{error}</p>}
    </div>
  )
}

export function BetaSignup({ initialType = 'vakman' }: { initialType?: BetaType }) {
  const [type, setType] = useState<BetaType>(initialType)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [voornaam, setVoornaam] = useState('')
  const utmRef = useRef<Utm>({})
  const copy = beta.types[type]

  useEffect(() => {
    utmRef.current = readUtm()
  }, [])

  function err(name: string) {
    return errors[name]
  }
  function invalid(name: string) {
    return cn(fieldBase, errors[name] && 'border-error focus-visible:ring-error')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const text = (name: string) => String(form.get(name) ?? '')
    const payload = {
      type,
      naam: text('naam'),
      bedrijf: text('bedrijf'),
      email: text('email'),
      gsm: text('gsm'),
      grootte: text('grootte'),
      consent: form.get('consent') === 'on',
      website: text('website'),
      ...utmRef.current,
    }

    const parsed = betaSchema.safeParse(payload)
    if (!parsed.success) {
      const next: Record<string, string> = {}
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0])
        if (!next[key]) next[key] = issue.message
      }
      setErrors(next)
      return
    }

    setErrors({})
    setStatus('submitting')
    try {
      const res = await fetch('/api/beta', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })
      if (res.ok) {
        setVoornaam(parsed.data.naam.split(/\s+/)[0] ?? '')
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <SectionShell id="beta" variant="white">
      <div className="grid overflow-hidden rounded-2xl ring-1 ring-ink/10 md:grid-cols-[5fr_7fr]">
        <div className="flex flex-col gap-4 bg-cta-block px-6 py-10 text-surface sm:px-8 md:gap-[18px] md:p-12">
          <h2 className="text-display-sm font-bold tracking-tight md:text-4xl md:leading-[1.12]">{beta.heading}</h2>
          <p className="text-cta-block-ink">{beta.body}</p>
          <p className="border-l-4 border-primary pl-3 font-medium text-surface">{beta.quote}</p>
          <p className="text-sm text-cta-block-ink">{beta.quoteDisclaimer}</p>
          <ol
            aria-label={beta.stepsAriaLabel}
            className="mt-6 grid gap-4 border-t border-surface/15 pt-6 md:mt-auto"
          >
            {beta.steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2rem_1fr] items-start gap-3 text-surface">
                <span aria-hidden className="grid size-8 place-items-center rounded-full bg-surface/15 text-sm font-bold">
                  {i + 1}
                </span>
                <span>
                  {step.title}
                  <small className="block text-sm text-cta-block-ink">{step.note}</small>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="min-w-0 bg-surface-alt px-6 py-10 sm:px-8 md:p-11">
          {status === 'success' ? (
            <div role="status" className="flex items-start gap-3">
              <CheckCircle2 aria-hidden className="mt-0.5 size-8 shrink-0 text-success" />
              <h3 className="text-2xl font-bold text-ink">
                {voornaam ? beta.successTitle(voornaam) : beta.successTitleFallback}
              </h3>
            </div>
          ) : (
            <>
              <div role="group" aria-label={beta.toggleAriaLabel} className="grid grid-cols-2 gap-1 rounded-xl bg-surface p-1 ring-1 ring-inset ring-ink/10">
                {(Object.keys(beta.types) as BetaType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={type === t}
                    onClick={() => setType(t)}
                    className={cn(
                      'min-h-[48px] rounded-lg px-3 text-base font-semibold transition-colors',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                      type === t ? 'bg-primary text-surface' : 'text-ink-muted hover:text-ink',
                    )}
                  >
                    {beta.types[t].toggleLabel}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 min-[560px]:grid-cols-2">
                <Field id="beta-naam" label={beta.fields.naam} error={err('naam')}>
                  <input id="beta-naam" name="naam" type="text" autoComplete="name" aria-invalid={Boolean(err('naam'))} className={invalid('naam')} />
                </Field>
                <Field id="beta-bedrijf" label={beta.fields.bedrijf} error={err('bedrijf')}>
                  <input id="beta-bedrijf" name="bedrijf" type="text" autoComplete="organization" aria-invalid={Boolean(err('bedrijf'))} className={invalid('bedrijf')} />
                </Field>
                </div>
                <div className="grid gap-4 min-[560px]:grid-cols-2">
                <Field id="beta-email" label={beta.fields.email} error={err('email')}>
                  <input id="beta-email" name="email" type="email" autoComplete="email" aria-invalid={Boolean(err('email'))} className={invalid('email')} />
                </Field>
                <Field id="beta-gsm" label={beta.fields.gsm} error={err('gsm')}>
                  <input id="beta-gsm" name="gsm" type="tel" autoComplete="tel" aria-invalid={Boolean(err('gsm'))} className={invalid('gsm')} />
                </Field>
                </div>
                <Field id="beta-grootte" label={copy.sizeLabel} error={err('grootte')}>
                  <select key={type} id="beta-grootte" name="grootte" defaultValue="" aria-invalid={Boolean(err('grootte'))} className={invalid('grootte')}>
                    <option value="" disabled>
                      {beta.fields.sizePlaceholder}
                    </option>
                    {copy.sizeOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>

                {/* Honeypot: buiten beeld en voor screenreaders verborgen. */}
                <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="beta-website">{beta.honeypotLabel}</label>
                  <input id="beta-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div>
                  <label htmlFor="beta-consent" className="flex min-h-[48px] items-start gap-3 text-sm text-ink-muted">
                    <input id="beta-consent" name="consent" type="checkbox" required aria-invalid={Boolean(err('consent'))} className="mt-0.5 size-6 shrink-0 accent-primary" />
                    <span>
                      {beta.consentBefore}
                      <a href={beta.consentHref} className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover">
                        {beta.consentLinkLabel}
                      </a>
                      .
                    </span>
                  </label>
                  {err('consent') && <p className="mt-1 text-sm text-error">{err('consent')}</p>}
                </div>

                {status === 'error' && (
                  <p role="alert" className="text-sm text-error">
                    {beta.errorMessage}
                  </p>
                )}

                <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                <p className="text-sm text-ink-muted md:order-first">{beta.reassure}</p>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className={cn(
                    'inline-flex min-h-[56px] w-full items-center justify-center rounded-xl bg-primary px-6 text-lg font-semibold text-surface md:w-auto md:px-7',
                    'transition-colors hover:bg-primary-hover disabled:opacity-60',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                  )}
                >
                  {status === 'submitting' ? beta.submittingLabel : copy.submitLabel}
                </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </SectionShell>
  )
}
