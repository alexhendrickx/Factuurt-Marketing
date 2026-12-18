'use client'
import { useEffect } from 'react'
import { formatCount, prefersReducedMotion } from '@/lib/motion'

/**
 * One observer for the whole page (port of the mockup's `AMB.scan`): every `.amb-rv`
 * gets `.is-in` once it enters the viewport, and every `[data-count]` counts up from 0
 * once. With reduced motion or without IntersectionObserver everything shows at once.
 * Server HTML already holds the final numbers, so no-JS and crawlers read real values.
 */
export function MotionRoot() {
  useEffect(() => {
    const reduce = prefersReducedMotion()
    const els = document.querySelectorAll<HTMLElement>('.amb-rv:not(.is-in),[data-count]:not([data-done])')
    const show = (el: HTMLElement) => {
      el.classList.add('is-in')
      if (el.dataset.count && !el.dataset.done) {
        el.dataset.done = '1'
        countUp(el, reduce)
      }
    }
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(show)
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          show(e.target as HTMLElement)
          io.unobserve(e.target)
        }),
      { rootMargin: '0px 0px -10% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return null
}

export function countUp(el: HTMLElement, reduce: boolean) {
  const end = Number(el.dataset.count)
  const dec = Number(el.dataset.dec ?? 0)
  if (reduce) {
    el.textContent = formatCount(end, dec)
    return
  }
  const t0 = performance.now()
  const dur = Number(el.dataset.dur ?? 1100)
  const step = (t: number) => {
    const p = Math.min(1, (t - t0) / dur)
    el.textContent = formatCount(end * (1 - Math.pow(1 - p, 3)), dec)
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}
