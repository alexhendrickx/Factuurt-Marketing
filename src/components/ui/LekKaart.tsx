'use client'
import { useEffect, useRef } from 'react'
import type { LekKaartContent } from '@/content/probleem'
import { prefersReducedMotion } from '@/lib/motion'
import './LekKaart.css'

const NBSP = ' '

/** Card with the money that leaked away on the example werf. The rows slide in once, when the card is on screen. */
export function LekKaart({ card }: { card: LekKaartContent }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // A class (not state): MotionRoot adds `is-in` to this same element and React must not reset it.
    const play = () => el.classList.add('is-played')
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      play()
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        play()
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="amb-lek amb-rv"
      role="group"
      aria-label={card.ariaLabel}
    >
      <div className="amb-lek-top">
        <b>{card.badge}</b>
        {card.werf}
      </div>
      <span className="amb-lek-lbl">{card.heading}</span>
      {card.leaks.map((leak, i) => (
        <div key={leak.label} className={i === 1 ? 'amb-lek-row amb-lek-b' : 'amb-lek-row'}>
          <span className="amb-lek-a">{leak.label}</span>
          <span className="amb-lek-v">{`−${NBSP}€${NBSP}${leak.amount}`}</span>
        </div>
      ))}
      <div className="amb-lek-res">
        <div className="amb-lek-l">
          <span className="amb-lek-big">{`€${NBSP}${card.total}`}</span>
          <span className="amb-lek-pc">{card.totalLabel}</span>
        </div>
      </div>
    </div>
  )
}
