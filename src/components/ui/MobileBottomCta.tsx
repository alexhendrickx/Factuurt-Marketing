'use client'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/cn'
import { Button } from '@/components/ui/Button'
import { site } from '@/content/site'

/**
 * Mobile-only fixed bottom CTA bar (< md breakpoint).
 * Displays primary CTA full-width with safe-area padding for notches/home-indicators.
 * Hides while the #beta section is in the viewport, so it never covers the form.
 */
export function MobileBottomCta() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const target = document.getElementById('beta')
    if (!target || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting))
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      role="region"
      aria-label={site.nav.mobileCtaAriaLabel}
      aria-hidden={hidden}
      inert={hidden}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 md:hidden',
        'border-t border-ink/10 bg-surface/95 backdrop-blur',
        'px-4 pt-3 transition-transform duration-200',
        hidden && 'translate-y-full',
      )}
      style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
    >
      <Button variant="primary" href={site.cta.beta.href} className="w-full">
        {site.cta.beta.label}
      </Button>
    </div>
  )
}
