import { ImageResponse } from 'next/og'
import { site } from '@/content/site'
import { tokens } from '@/styles/tokens'

export const alt = site.meta.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Gegenereerde OG-image: merknaam + tagline in de Ambacto-huisstijl (groen, D-004). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: `linear-gradient(135deg, ${tokens.primary} 0%, ${tokens.primaryHover} 100%)`,
          color: tokens.surface,
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: '-0.03em' }}>
          {site.brand.name}
        </div>
        <div style={{ marginTop: 24, fontSize: 44, fontWeight: 600, color: tokens.primaryDim, maxWidth: 900 }}>
          Een manager voor de zaak achter je vak.
        </div>
        <div style={{ marginTop: 40, fontSize: 28, color: tokens.primaryDim }}>
          De app voor zelfstandige elektriciens in België
        </div>
      </div>
    ),
    size,
  )
}
