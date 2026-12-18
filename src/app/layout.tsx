import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { IBM_Plex_Mono, Inter } from 'next/font/google'
import { site } from '@/content/site'
import { SiteAnalytics } from '@/components/analytics/SiteAnalytics'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

/** Numbers on the paper documents (Document, MargeKaart). */
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: '500',
  variable: '--font-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.meta.title,
  description: site.meta.description,
  keywords: site.meta.keywords,
  applicationName: site.brand.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'nl_BE',
    url: site.url,
    siteName: site.brand.name,
    title: site.meta.title,
    description: site.meta.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: site.meta.title,
    description: site.meta.description,
  },
  robots: { index: true, follow: true },
}

/** Structured data — helpt Google de app te begrijpen (PLAN §9). */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: site.brand.name,
  description: site.meta.description,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'iOS, Android, Web',
  url: site.url,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="nl" className={`${inter.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Reveal classes only hide content once JS is known to run (see styles/base.css). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('amb-js')" }} />
      </head>
      <body>
        {children}
        <SiteAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  )
}
