import type { NextConfig } from 'next'

/**
 * Production addresses with the old name (D-030). Each sends every path to the same path on
 * ambacto.be. `has.value` is matched as a full-string pattern, so the dots are escaped and preview
 * addresses (`<project>-<hash>-<team>.vercel.app`, `<project>-git-<branch>-<team>.vercel.app`) keep working.
 */
const OLD_HOSTS = ['factuurt-marketing\\.vercel\\.app', 'faktuurt-marketing\\.vercel\\.app']

const nextConfig: NextConfig = {
  async redirects() {
    return OLD_HOSTS.map((value) => ({
      source: '/:path*',
      has: [{ type: 'host' as const, value }],
      destination: 'https://ambacto.be/:path*',
      permanent: true,
    }))
  },
}

export default nextConfig
