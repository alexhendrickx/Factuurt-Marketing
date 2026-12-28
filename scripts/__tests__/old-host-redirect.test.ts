import { getRedirectUrl, unstable_getResponseFromNextConfig } from 'next/experimental/testing/server'
import { describe, expect, it } from 'vitest'
import nextConfig from '../../next.config'

async function visit(host: string, path: string) {
  const response = await unstable_getResponseFromNextConfig({
    url: `https://${host}${path}`,
    nextConfig,
    headers: { host },
  })
  return { status: response.status, to: getRedirectUrl(response) }
}

describe('the old vercel.app addresses (D-030)', () => {
  it.each([
    ['factuurt-marketing.vercel.app', '/', 'https://ambacto.be/'],
    ['faktuurt-marketing.vercel.app', '/', 'https://ambacto.be/'],
    ['factuurt-marketing.vercel.app', '/privacy', 'https://ambacto.be/privacy'],
    ['factuurt-marketing.vercel.app', '/a/b/c', 'https://ambacto.be/a/b/c'],
    [
      'faktuurt-marketing.vercel.app',
      '/voorwaarden?utm_source=tiktok',
      'https://ambacto.be/voorwaarden?utm_source=tiktok',
    ],
  ])('%s%s goes permanently to %s', async (host, path, to) => {
    expect(await visit(host, path)).toEqual({ status: 308, to })
  })

  it.each([
    'ambacto.be',
    'localhost:3100',
    'faktuurt-marketing-git-main-mevit.vercel.app',
    'faktuurt-marketing-abc123def-mevit.vercel.app',
    'faktuurt-marketing-mevit.vercel.app',
    'factuurt-marketingxvercel.app',
  ])('%s is not redirected', async (host) => {
    expect((await visit(host, '/privacy')).to).toBeNull()
  })
})
