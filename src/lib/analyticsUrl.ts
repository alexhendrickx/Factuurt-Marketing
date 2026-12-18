import { UTM_KEYS } from '@/lib/utm'

/**
 * The URL that Vercel Web Analytics may see: path plus valid utm_* values only.
 * Any other query value (a typo, a pasted e-mail, a click id) never leaves the page.
 */
export function analyticsUrl(raw: string): string {
  const url = new URL(raw)
  const kept = new URLSearchParams()
  for (const key of UTM_KEYS) {
    const value = url.searchParams.get(key)
    if (value && /^[a-z0-9_-]{1,100}$/.test(value)) kept.set(key, value)
  }
  const query = kept.toString()
  return `${url.origin}${url.pathname}${query ? `?${query}` : ''}`
}
