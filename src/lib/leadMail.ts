import { createHash } from 'node:crypto'
import { Resend } from 'resend'
import { demo } from '@/content/demo'
import type { DemoInput } from '@/lib/demoSchema'

/** What happened to the database copy of the lead; the mail says so. */
export type StoreResult = 'stored' | 'failed' | 'off'

const STORE_LINE: Record<StoreResult, string> = {
  stored: 'Opgeslagen in de leads-database · status: nieuw',
  failed: 'LET OP: opslaan in de database is mislukt, enkel deze mail bewaart de lead.',
  off: 'Geen leads-database ingesteld: enkel deze mail bewaart de lead.',
}

/**
 * The first lines of the mail. A phone shows the subject and the start of the text on a locked
 * screen, so neither names the person (D-031). Long on purpose: it fills the preview.
 */
export const PREVIEW = [
  'Er is een nieuwe demo-aanvraag binnen via ambacto.be.',
  'Op de site staat dat we binnen 2 werkdagen bellen. Hoe sneller je belt, hoe beter.',
  'De naam en het nummer staan onder de streep. Open deze mail om ze te lezen.',
].join('\n')

export interface LeadMail {
  from: string
  to: string
  replyTo: string
  subject: string
  text: string
}

function sourceLine(lead: DemoInput): string {
  const parts = [lead.utm_source, lead.utm_medium, lead.utm_campaign, lead.utm_content].filter(Boolean)
  return parts.length > 0 ? parts.join(' · ') : 'direct'
}

/** The label the lead picked, looked up from the fixed list (the schema already mapped unknown values to 'anders'). */
function bronLine(lead: DemoInput): string {
  if (!lead.bron) return '(niet ingevuld)'
  return demo.form.bronOptions.find((o) => o.value === lead.bron)?.label ?? 'Anders'
}

const sha256 = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex')

/**
 * The same lead always gives the same mail: no time or random value in here, because the
 * idempotency key is a hash of the whole mail. The code in the subject keeps two leads
 * from landing in one mail thread.
 */
export function buildLeadMail(lead: DemoInput, from: string, to: string, store: StoreResult): LeadMail {
  const code = sha256(lead).slice(0, 4).toUpperCase()
  return {
    from,
    to,
    replyTo: lead.email,
    // Keep "Nieuwe demo-aanvraag": the weekly count and the owner's mail filter search for it.
    subject: `Nieuwe demo-aanvraag ${code} (${lead.grootte} op de werf)`,
    text: [
      PREVIEW,
      '',
      '----------------------------------------',
      `Naam:     ${lead.naam}`,
      `Bedrijf:  ${lead.bedrijf || '(niet ingevuld)'}`,
      `E-mail:   ${lead.email}`,
      `Gsm:      ${lead.gsm}`,
      `Grootte:  ${lead.grootte}`,
      `Gehoord:  ${bronLine(lead)}`,
      `Bron:     ${sourceLine(lead)}`,
      '',
      STORE_LINE[store],
    ].join('\n'),
  }
}

export const ATTEMPT_TIMEOUT_MS = 6000
/** Waits before the second and the third attempt. */
export const RETRY_WAITS_MS = [500, 2000] as const

type SendError = { name: string; statusCode: number | null }

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** The SDK has no timeout of its own. */
async function attempt(resend: Resend, mail: LeadMail, idempotencyKey: string): Promise<SendError | null> {
  let timer: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<SendError>((resolve) => {
    timer = setTimeout(() => resolve({ name: 'timeout', statusCode: null }), ATTEMPT_TIMEOUT_MS)
  })
  try {
    return await Promise.race([
      resend.emails.send(mail, { idempotencyKey }).then(
        ({ error }) => error,
        () => ({ name: 'network', statusCode: null }),
      ),
      timeout,
    ])
  } finally {
    clearTimeout(timer)
  }
}

/** Worth another try: no answer, a server fault, too fast, or the same mail still being sent. */
function canRetry({ name, statusCode }: SendError): boolean {
  return (
    statusCode === null ||
    statusCode >= 500 ||
    name === 'rate_limit_exceeded' ||
    name === 'concurrent_idempotent_requests'
  )
}

/**
 * Sends the mail, with two more attempts when that can help. Every attempt, and every later
 * request with the same content within 24 hours, carries the same key, so Resend sends it once.
 * Throws an error that holds only Resend's error name, never its message or the lead.
 */
export async function sendLeadMail(mail: LeadMail, apiKey: string): Promise<void> {
  const resend = new Resend(apiKey)
  const key = `demo-${sha256(mail)}`
  let error = await attempt(resend, mail, key)
  for (const ms of RETRY_WAITS_MS) {
    if (!error || !canRetry(error)) break
    await wait(ms)
    error = await attempt(resend, mail, key)
  }
  if (error) throw new Error(`resend-${error.name}`)
}
