'use client'
import { useEffect, useRef, type ReactNode } from 'react'
import { prefersReducedMotion } from '@/lib/motion'
import { countUp } from './MotionRoot'

const COUNT_DELAY_MS = 1050
const CUE_DELAY_MS = 2400

/**
 * Stage of the `som` margin card: once it is 30 % in view it gets `.is-go` (rows, strip and bar
 * build up in order), the numbers count up after 1.05 s, and Bas gets his cue at 2.4 s. The server
 * HTML holds the final numbers; with reduced motion nothing animates and nothing is replayed.
 */
export function MargeStage({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const reduce = prefersReducedMotion()
    if (reduce || !('IntersectionObserver' in window)) {
      root.classList.add('is-go')
      return
    }
    const timers: number[] = []
    const run = () => {
      root.classList.add('is-go')
      timers.push(
        window.setTimeout(() => {
          root.querySelectorAll<HTMLElement>('[data-count]').forEach((n) => countUp(n, false))
        }, COUNT_DELAY_MS),
        window.setTimeout(() => {
          document
            .querySelector('[data-bas-anchor="marge"]')
            ?.dispatchEvent(new CustomEvent('amb-bas-cue'))
        }, CUE_DELAY_MS),
      )
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        run()
      },
      { threshold: 0.3 },
    )
    io.observe(root)
    return () => {
      io.disconnect()
      timers.forEach(window.clearTimeout)
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
