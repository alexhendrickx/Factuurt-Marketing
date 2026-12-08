import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { betaSchema, type BetaInput } from '@/lib/betaSchema'

/** Nooit statisch pre-renderen — dit is een verzend-endpoint. */
export const dynamic = 'force-dynamic'

const FROM = process.env.CONTACT_FROM_EMAIL ?? 'Ambacto <onboarding@resend.dev>'
const FETCH_TIMEOUT_MS = 8000

/**
 * Rate limit per IP: 5 aanmeldingen per 10 minuten. Best-effort: het geheugen
 * leeft per serverless-instance en wordt bij cold starts leeggemaakt, dus dit
 * remt gewone spam maar is geen harde garantie.
 */
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key)
    }
  }
  return false
}

function clientIp(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
}

async function storeLead(lead: BetaInput, consentAt: string, url: string, key: string) {
  const res = await fetch(`${url}/rest/v1/rpc/submit_beta_lead`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      apikey: key,
      // A legacy service_role key is a JWT and also goes in Authorization.
      // A new sb_secret_ key is not a JWT and belongs in apikey only.
      ...(key.startsWith('sb_') ? {} : { Authorization: `Bearer ${key}` }),
    },
    body: JSON.stringify({
      p_type: lead.type,
      p_naam: lead.naam,
      p_bedrijf: lead.bedrijf,
      p_email: lead.email,
      p_gsm: lead.gsm,
      p_grootte: lead.grootte,
      p_consent_at: consentAt,
      p_utm_source: lead.utm_source ?? null,
      p_utm_medium: lead.utm_medium ?? null,
      p_utm_campaign: lead.utm_campaign ?? null,
      p_utm_content: lead.utm_content ?? null,
    }),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  })
  if (!res.ok) throw new Error(`supabase-status-${res.status}`)
}

function sourceLine(lead: BetaInput): string {
  const parts = [lead.utm_source, lead.utm_medium, lead.utm_campaign, lead.utm_content].filter(Boolean)
  return parts.length > 0 ? parts.join(' · ') : 'direct'
}

async function sendMail(lead: BetaInput, to: string, apiKey: string, stored: boolean) {
  const role = lead.type === 'vakman' ? 'vakman' : 'boekhouder'
  const subject = `Nieuwe beta-lead: ${lead.bedrijf} (${role}, ${lead.grootte})`.replace(/[\r\n]+/g, ' ')
  const text = [
    `Naam:     ${lead.naam}`,
    `Bedrijf:  ${lead.bedrijf}`,
    `E-mail:   ${lead.email}`,
    `Gsm:      ${lead.gsm}`,
    `Type:     ${role}`,
    `Grootte:  ${lead.grootte}`,
    `Bron:     ${sourceLine(lead)}`,
    '',
    stored ? 'Opgeslagen in marketing.leads · status: nieuw' : 'LET OP: opslaan in de database is mislukt, enkel deze mail bewaart de lead.',
  ].join('\n')

  const { error } = await new Resend(apiKey).emails.send({
    from: FROM,
    to,
    replyTo: lead.email,
    subject,
    text,
  })
  if (error) throw new Error('resend-error')
}

export async function POST(request: Request) {
  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ error: 'invalid-json' }, { status: 400 })
  }

  if (rateLimited(clientIp(request))) {
    return NextResponse.json({ error: 'rate-limited' }, { status: 429 })
  }

  const parsed = betaSchema.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json({ error: 'validation' }, { status: 422 })
  }
  const lead = parsed.data

  // Honeypot gevuld → bot. Nep-ok, niets opslaan of versturen.
  if (lead.website && lead.website.length > 0) {
    return NextResponse.json({ ok: true })
  }

  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/+$/, '')
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const resendKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const db = supabaseUrl && supabaseKey ? { url: supabaseUrl, key: supabaseKey } : null
  const mail = resendKey && to ? { apiKey: resendKey, to } : null

  if (!db && !mail) {
    console.warn('[api/beta] Supabase en Resend zijn niet geconfigureerd, aanmelding niet verwerkt.')
    return NextResponse.json({ error: 'not-configured' }, { status: 503 })
  }

  const consentAt = new Date().toISOString()

  // Opslaan eerst, zodat de mail kan melden of de DB-write gelukt is. Een
  // mislukking van het ene kanaal blokkeert het andere nooit.
  let stored = false
  if (db) {
    try {
      await storeLead(lead, consentAt, db.url, db.key)
      stored = true
    } catch (err) {
      console.error('[api/beta] opslaan mislukt:', err instanceof Error ? err.message : 'onbekend')
    }
  }

  let mailed = false
  if (mail) {
    try {
      await sendMail(lead, mail.to, mail.apiKey, stored)
      mailed = true
    } catch (err) {
      console.error('[api/beta] mail mislukt:', err instanceof Error ? err.message : 'onbekend')
    }
  }

  if (!stored && !mailed) {
    return NextResponse.json({ error: 'send-failed' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
