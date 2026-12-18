'use client'
import { useEffect, useRef, type ReactNode } from 'react'
import { prefersReducedMotion } from '@/lib/motion'
import { countUp } from './MotionRoot'

const CARD_DELAY_MS = 700

/**
 * Hero stage with the factuur and the margin card. The markup is the final state. Once 30 % in
 * view (and without reduced motion) the sheet rises, 700 ms later the card rises and its number
 * counts up. Played once.
 */
export function HeroStage({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = ref.current
    if (!stage || prefersReducedMotion() || !('IntersectionObserver' in window)) return
    const eur = stage.querySelector<HTMLElement>('[data-count]')
    let timer = 0
    const jump = (apply: () => void) => {
      stage.classList.add('is-nt')
      apply()
      void stage.offsetWidth
      stage.classList.remove('is-nt')
    }
    jump(() => {
      stage.classList.add('is-ps', 'is-pm')
      if (eur) eur.textContent = '0'
    })
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return
        io.disconnect()
        stage.classList.remove('is-ps')
        timer = window.setTimeout(() => {
          stage.classList.remove('is-pm')
          if (eur) countUp(eur, false)
        }, CARD_DELAY_MS)
      },
      { threshold: 0.3 },
    )
    io.observe(stage)
    return () => {
      io.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <div ref={ref} className="amb-hero-stg" role="img" aria-label={label}>
      {children}
    </div>
  )
}
