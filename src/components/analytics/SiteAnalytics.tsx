'use client'

import { Analytics } from '@vercel/analytics/next'
import { analyticsUrl } from '@/lib/analyticsUrl'

/** Vercel Web Analytics: no cookies, nothing stored on the device; only path and utm_* leave the page. */
export function SiteAnalytics() {
  return <Analytics beforeSend={(event) => ({ ...event, url: analyticsUrl(event.url) })} />
}
