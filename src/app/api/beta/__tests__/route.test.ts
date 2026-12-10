import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const send = vi.fn()
vi.mock('resend', () => ({
  Resend: class {
    emails = { send }
  },
}))

import { POST } from '../route'

const lead = {
  type: 'vakman',
  naam: 'Jan Peeters',
  bedrijf: 'Peeters Elektro',
  email: 'jan@peeters-elektro.be',
  gsm: '0470 12 34 56',
  grootte: '2–5',
  consent: true,
  utm_source: 'tiktok',
}

let ipCounter = 0
function req(body: unknown, raw = false) {
  return new Request('http://localhost/api/beta', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': `10.0.0.${++ipCounter}` },
    body: raw ? (body as string) : JSON.stringify(body),
  })
}

const fetchMock = vi.fn()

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
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('POST /api/beta', () => {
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
    expect(mail.subject).toBe('Nieuwe beta-lead: Peeters Elektro (vakman, 2–5)')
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
    send.mockResolvedValue({ error: { message: 'nope' } })
    expect((await POST(req(lead))).status).toBe(200)
  })

  it('beide falen: 502', async () => {
    fetchMock.mockRejectedValue(new Error('network'))
    send.mockResolvedValue({ error: { message: 'nope' } })
    expect((await POST(req(lead))).status).toBe(502)
  })

  it('logt geen persoonsgegevens', async () => {
    fetchMock.mockRejectedValue(new Error('network'))
    send.mockResolvedValue({ error: { message: lead.email } })
    await POST(req(lead))
    const logged = JSON.stringify(vi.mocked(console.error).mock.calls)
    expect(logged).not.toContain(lead.email)
    expect(logged).not.toContain(lead.naam)
  })

  it('rate limit: 6e aanvraag van hetzelfde IP geeft 429', async () => {
    const same = () =>
      new Request('http://localhost/api/beta', {
        method: 'POST',
        headers: { 'x-forwarded-for': '203.0.113.9' },
        body: JSON.stringify(lead),
      })
    for (let i = 0; i < 5; i++) expect((await POST(same())).status).toBe(200)
    expect((await POST(same())).status).toBe(429)
  })
})
