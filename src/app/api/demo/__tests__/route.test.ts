import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const send = vi.fn()
vi.mock('resend', () => ({
  Resend: class {
    emails = { send }
  },
}))

import { POST } from '../route'
import { ATTEMPT_TIMEOUT_MS, PREVIEW } from '@/lib/leadMail'

const lead = {
  naam: 'Jan Peeters',
  bedrijf: 'Peeters Elektro',
  email: 'jan@peeters-elektro.be',
  gsm: '0470 12 34 56',
  grootte: '2-5',
  consent: true,
  utm_source: 'tiktok',
}

let ipCounter = 0
function req(body: unknown, raw = false) {
  return new Request('http://localhost/api/demo', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': `10.0.0.${++ipCounter}` },
    body: raw ? (body as string) : JSON.stringify(body),
  })
}

const fetchMock = vi.fn()

/** Runs the retries without waiting for them. */
async function post(request: Request) {
  vi.useFakeTimers()
  const res = POST(request)
  await vi.runAllTimersAsync()
  return res
}

const DOWN = { error: { name: 'internal_server_error', statusCode: 500, message: 'nope' } }

beforeEach(() => {
  vi.stubEnv('LEADS_SUPABASE_URL', 'https://example.supabase.co')
  vi.stubEnv('LEADS_SUPABASE_SECRET_KEY', 'service-key')
  vi.stubEnv('RESEND_API_KEY', 'resend-key')
  vi.stubEnv('CONTACT_TO_EMAIL', 'owner@example.com')
  fetchMock.mockReset().mockResolvedValue(new Response('"uuid"', { status: 200 }))
  send.mockReset().mockResolvedValue({ error: null })
  vi.stubGlobal('fetch', fetchMock)
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.spyOn(console, 'warn').mockImplementation(() => {})
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('POST /api/demo', () => {
  it('geldig: 200, slaat op en mailt', async () => {
    const res = await POST(req(lead))
    expect(res.status).toBe(200)
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe('https://example.supabase.co/rest/v1/rpc/submit_beta_lead')
    expect(init.headers.apikey).toBe('service-key')
    expect(init.headers.Authorization).toBe('Bearer service-key')
    const body = JSON.parse(init.body)
    expect(body.p_email).toBe(lead.email)
    expect(body.p_utm_source).toBe('tiktok')
    expect(body.p_consent_at).toBeTruthy()
    expect(send).toHaveBeenCalledTimes(1)
    const mail = send.mock.calls[0][0]
    expect(mail.to).toBe('owner@example.com')
    expect(mail.replyTo).toBe(lead.email)
    expect(mail.subject).toMatch(/^Nieuwe demo-aanvraag [0-9A-F]{4} \(2-5 op de werf\)$/)
    expect(mail.text).toContain('Naam:     Jan Peeters')
    expect(mail.text).toContain('Gsm:      0470 12 34 56')
  })

  it('hoe hoorde je van ons: een gekende waarde gaat naar de database en de mail', async () => {
    expect((await POST(req({ ...lead, bron: 'tiktok' }))).status).toBe(200)
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).p_bron).toBe('tiktok')
    expect(send.mock.calls[0][0].text).toContain('Gehoord:  TikTok')
  })

  it('hoe hoorde je van ons: een telefoontje van Ambacto komt zo in de mail', async () => {
    expect((await POST(req({ ...lead, bron: 'telefoontje' }))).status).toBe(200)
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).p_bron).toBe('telefoontje')
    expect(send.mock.calls[0][0].text).toContain('Gehoord:  Telefoontje van Ambacto')
  })

  it('hoe hoorde je van ons: een onbekende waarde wordt anders, nooit de ruwe tekst', async () => {
    const raw = '<img src=x onerror=alert(1)>'
    expect((await POST(req({ ...lead, bron: raw }))).status).toBe(200)
    const body = fetchMock.mock.calls[0][1].body as string
    expect(JSON.parse(body).p_bron).toBe('anders')
    expect(body).not.toContain('onerror')
    const mail = send.mock.calls[0][0]
    expect(mail.text).toContain('Gehoord:  Anders')
    expect(JSON.stringify(mail)).not.toContain('onerror')
  })

  it('hoe hoorde je van ons: geen antwoord is null en "(niet ingevuld)"', async () => {
    expect((await POST(req({ ...lead, bron: '' }))).status).toBe(200)
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).p_bron).toBeNull()
    expect(send.mock.calls[0][0].text).toContain('Gehoord:  (niet ingevuld)')
  })

  it('ongeldige JSON: 400', async () => {
    expect((await POST(req('{nope', true))).status).toBe(400)
  })

  it('honeypot gevuld: nep-ok zonder calls', async () => {
    const res = await POST(req({ ...lead, website: 'http://spam.example' }))
    expect(res.status).toBe(200)
    expect(fetchMock).not.toHaveBeenCalled()
    expect(send).not.toHaveBeenCalled()
  })

  it('niet geconfigureerd: 503', async () => {
    vi.stubEnv('LEADS_SUPABASE_URL', '')
    vi.stubEnv('RESEND_API_KEY', '')
    expect((await POST(req(lead))).status).toBe(503)
  })

  it('ongeldig: 422', async () => {
    expect((await POST(req({ ...lead, consent: false }))).status).toBe(422)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('DB faalt maar mail lukt: 200', async () => {
    fetchMock.mockResolvedValue(new Response('boom', { status: 500 }))
    const res = await POST(req(lead))
    expect(res.status).toBe(200)
    expect(send).toHaveBeenCalledTimes(1)
  })

  it('zonder leads-database: enkel mail, 200, mail zegt dat enkel de mail de lead bewaart', async () => {
    vi.stubEnv('LEADS_SUPABASE_URL', '')
    vi.stubEnv('LEADS_SUPABASE_SECRET_KEY', '')
    const res = await POST(req(lead))
    expect(res.status).toBe(200)
    expect(fetchMock).not.toHaveBeenCalled()
    expect(send.mock.calls[0][0].text).toContain('Geen leads-database ingesteld')
  })

  it('negeert de oude SUPABASE_*-namen van het app-project', async () => {
    vi.stubEnv('LEADS_SUPABASE_URL', '')
    vi.stubEnv('LEADS_SUPABASE_SECRET_KEY', '')
    vi.stubEnv('SUPABASE_URL', 'https://app-project.supabase.co')
    vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'app-key')
    expect((await POST(req(lead))).status).toBe(200)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('DB faalt: mail meldt dat opslaan mislukt is', async () => {
    fetchMock.mockResolvedValue(new Response('boom', { status: 401 }))
    await POST(req(lead))
    expect(send.mock.calls[0][0].text).toContain('LET OP')
  })

  it('mail faalt maar DB lukt: 200', async () => {
    send.mockResolvedValue(DOWN)
    expect((await post(req(lead))).status).toBe(200)
  })

  it('beide falen: 502', async () => {
    fetchMock.mockRejectedValue(new Error('network'))
    send.mockResolvedValue(DOWN)
    expect((await post(req(lead))).status).toBe(502)
  })

  it('logt geen persoonsgegevens', async () => {
    fetchMock.mockRejectedValue(new Error('network'))
    send.mockResolvedValue({ error: { ...DOWN.error, message: `${lead.email} ${lead.naam} ${lead.gsm}` } })
    await post(req(lead))
    const logged = JSON.stringify(vi.mocked(console.error).mock.calls)
    expect(logged).not.toContain(lead.email)
    expect(logged).not.toContain(lead.naam)
    expect(logged).not.toContain(lead.gsm)
    expect(logged).toContain('resend-internal_server_error')
  })

  describe('melding op een vergrendeld scherm', () => {
    it('onderwerp en begin van de mail noemen de persoon niet', async () => {
      await POST(req(lead))
      const { subject, text } = send.mock.calls[0][0]
      const seen = `${subject}\n${text.slice(0, 200)}`
      for (const own of [lead.naam, lead.bedrijf, lead.email, lead.gsm, 'Jan', 'Peeters']) expect(seen).not.toContain(own)
      expect(PREVIEW.length).toBeGreaterThanOrEqual(200)
    })
  })

  describe('mail lukt niet meteen', () => {
    const noDb = () => {
      vi.stubEnv('LEADS_SUPABASE_URL', '')
      vi.stubEnv('LEADS_SUPABASE_SECRET_KEY', '')
    }

    it('eerste poging faalt: probeert opnieuw met dezelfde sleutel, 200', async () => {
      noDb()
      send.mockResolvedValueOnce(DOWN)
      expect((await post(req(lead))).status).toBe(200)
      expect(send).toHaveBeenCalledTimes(2)
      expect(send.mock.calls[0][1].idempotencyKey).toMatch(/^demo-[0-9a-f]{64}$/)
      expect(send.mock.calls[1][1]).toEqual(send.mock.calls[0][1])
    })

    it('blijft falen: stopt na drie pogingen, 502, nooit een valse bevestiging', async () => {
      noDb()
      send.mockResolvedValue(DOWN)
      expect((await post(req(lead))).status).toBe(502)
      expect(send).toHaveBeenCalledTimes(3)
    })

    it('geen antwoord: een poging stopt na de time-out', async () => {
      noDb()
      send.mockReturnValue(new Promise(() => {}))
      const started = Date.now()
      expect((await post(req(lead))).status).toBe(502)
      expect(send).toHaveBeenCalledTimes(3)
      expect(Date.now() - started).toBeLessThan(ATTEMPT_TIMEOUT_MS * 3 + 5000)
    })

    it.each([
      ['validation_error', 422, 1],
      ['daily_quota_exceeded', 429, 1],
      ['rate_limit_exceeded', 429, 3],
      ['concurrent_idempotent_requests', 409, 3],
    ])('%s: %i geeft %i poging(en)', async (name, statusCode, times) => {
      noDb()
      send.mockResolvedValue({ error: { name, statusCode, message: 'x' } })
      expect((await post(req(lead))).status).toBe(502)
      expect(send).toHaveBeenCalledTimes(times)
    })
  })

  it('dubbel verstuurd: dezelfde aanvraag krijgt dezelfde sleutel, een verbeterde een andere', async () => {
    await POST(req(lead))
    await POST(req(lead))
    await POST(req({ ...lead, gsm: '0470 65 43 21' }))
    const keys = send.mock.calls.map((c) => c[1].idempotencyKey)
    expect(keys[1]).toBe(keys[0])
    expect(keys[2]).not.toBe(keys[0])
    expect(send.mock.calls[2][0].subject).not.toBe(send.mock.calls[0][0].subject)
  })

  it('rate limit: 6e aanvraag van hetzelfde IP geeft 429', async () => {
    const same = () =>
      new Request('http://localhost/api/demo', {
        method: 'POST',
        headers: { 'x-forwarded-for': '203.0.113.9' },
        body: JSON.stringify(lead),
      })
    for (let i = 0; i < 5; i++) expect((await POST(same())).status).toBe(200)
    expect((await POST(same())).status).toBe(429)
  })
})
