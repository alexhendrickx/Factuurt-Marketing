/* global process */
// Local stand-in for the Resend API during e2e: the real /api/demo route runs, no mail leaves the machine.
// POST /emails records the body; GET /__sent returns what was recorded. A repeated Idempotency-Key answers
// with the first id and records nothing, as Resend does. "STUB-FAIL-ONCE" or "STUB-FAIL-ALWAYS" in the mail
// text makes that one mail fail, so parallel tests do not touch each other.
import { createServer } from 'node:http'

const sent = []
const idByKey = new Map()
const failedOnce = new Set()
const port = Number(process.env.RESEND_STUB_PORT ?? 3199)

createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/emails') {
    let body = ''
    req.on('data', (c) => (body += c))
    req.on('end', () => {
      const mail = JSON.parse(body || '{}')
      const key = req.headers['idempotency-key']
      const text = mail.text ?? ''
      if (text.includes('STUB-FAIL-ALWAYS') || (text.includes('STUB-FAIL-ONCE') && !failedOnce.has(key))) {
        failedOnce.add(key)
        res.writeHead(500, { 'content-type': 'application/json' })
        res.end(JSON.stringify({ name: 'internal_server_error', statusCode: 500, message: 'stub failure' }))
        return
      }
      if (!key || !idByKey.has(key)) {
        sent.push(mail)
        if (key) idByKey.set(key, `stub-${sent.length}`)
      }
      res.writeHead(200, { 'content-type': 'application/json' })
      res.end(JSON.stringify({ id: idByKey.get(key) ?? `stub-${sent.length}` }))
    })
    return
  }
  if (req.method === 'GET' && req.url === '/__sent') {
    res.writeHead(200, { 'content-type': 'application/json' })
    res.end(JSON.stringify(sent))
    return
  }
  res.writeHead(req.url === '/' ? 200 : 404)
  res.end()
}).listen(port, '127.0.0.1')
