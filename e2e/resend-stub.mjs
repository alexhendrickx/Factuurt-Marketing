/* global process */
// Local stand-in for the Resend API during e2e: the real /api/demo route runs, no mail leaves the machine.
// POST /emails records the body; GET /__sent returns what was recorded.
import { createServer } from 'node:http'

const sent = []
const port = Number(process.env.RESEND_STUB_PORT ?? 3199)

createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/emails') {
    let body = ''
    req.on('data', (c) => (body += c))
    req.on('end', () => {
      sent.push(JSON.parse(body || '{}'))
      res.writeHead(200, { 'content-type': 'application/json' })
      res.end(JSON.stringify({ id: `stub-${sent.length}` }))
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
