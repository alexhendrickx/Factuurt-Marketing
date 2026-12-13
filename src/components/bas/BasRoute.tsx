'use client'
import { useEffect } from 'react'
import { prefersReducedMotion } from '@/lib/motion'
import { BasCtx } from './ctx'
import { momentsFor } from './figure'
import { demo, hero, hoe, marge } from './moments'
import './Bas.css'

const MOMENTS = { hero, hoe, marge, demo }
/** Wait this long after a resize or load before the figures measure their spots again. */
const RELAYOUT_MS = 120

/**
 * Bas walks through the page: a figure drawn only through `bas.ts`, placed in the anchors the
 * sections render (`[data-bas-anchor]`). Hero, hoe, marge and demo on tablet and desktop, hero and
 * demo on a phone, each played once and ending in a pose that stays. At most one figure shows at
 * a time. Reduced motion: every end pose at once and no `amb-bas-play` events.
 */
export function BasRoute() {
  useEffect(() => {
    const c = new BasCtx(prefersReducedMotion())
    for (const m of momentsFor(window.innerWidth)) {
      try {
        MOMENTS[m](c)
      } catch (e) {
        console.warn('bas moment', m, e)
      }
    }
    let timer = 0
    const later = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => c.relayout(), RELAYOUT_MS)
    }
    let raf = 0
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0
        c.arbitrate()
      })
    }
    c.listen('resize', later)
    c.listen('load', later)
    c.listen('scroll', onScroll, true)
    c.watchSize(later)
    c.every(() => c.arbitrate(), RELAYOUT_MS)
    c.later(() => c.relayout(), 800)
    c.later(() => c.relayout(), 2500)
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
      c.dispose()
    }
  }, [])
  return null
}
