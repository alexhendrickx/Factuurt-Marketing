'use client'
import { useEffect, useRef, type ReactNode } from 'react'

/** The next sheet comes forward once its step has its top above this share of the viewport height. */
const ACTIVATE_AT = 0.35

/**
 * Wrapper of the three steps and the sheet stack. Keeps `data-step` (0, 1 or 2) up to date while
 * scrolling; Hoe.css turns it into the active step and the order of the stack.
 */
export function HoeTracker({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-hoe-step]'))
    let current = -1
    let ticking = false
    const update = () => {
      ticking = false
      let index = 0
      steps.forEach((s, j) => {
        if (s.getBoundingClientRect().top < window.innerHeight * ACTIVATE_AT) index = j
      })
      if (index === current) return
      current = index
      root.dataset.step = String(index)
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div ref={ref} className={className} data-step="0">
      {children}
    </div>
  )
}
