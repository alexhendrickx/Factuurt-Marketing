'use client'
import { useEffect, useRef, useState } from 'react'
import type { HoeStap } from '@/content/hoe'
import { AppGsm } from './AppGsm'
import './StappenScroll.css'

export interface StappenScrollProps {
  stappen: readonly HoeStap[]
  /** Pill on the screen, e.g. "Voorbeeld uit de app". */
  label: string
  /** Accessible name of the step list and of the screen pane. */
  lijstLabel: string
  schermLabel: string
  className?: string
}

/**
 * Scroll steps (D2, D-023): a list of steps beside a sticky pane whose app screen follows the step
 * that crosses the middle of the viewport. Server HTML and no-JS show step 1. With reduced motion
 * the screen swaps without a fade (CSS). Every screen sits in the DOM so the swap never loads late;
 * the inactive ones are hidden from screen readers.
 */
export function StappenScroll({ stappen, label, lijstLabel, schermLabel, className }: StappenScrollProps) {
  const [actief, setActief] = useState(0)
  const lijst = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const items = lijst.current?.querySelectorAll<HTMLElement>('[data-stap]')
    if (!items?.length || !('IntersectionObserver' in window)) return
    // A thin band across the middle of the viewport: the step inside it is the active one.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActief(Number((e.target as HTMLElement).dataset.stap))
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className={['amb-stappen', className].filter(Boolean).join(' ')}>
      <ol ref={lijst} className="amb-stappen-list" aria-label={lijstLabel}>
        {stappen.map((s, i) => (
          <li key={s.nr} data-stap={i} className={i === actief ? 'is-on' : undefined} aria-current={i === actief ? 'step' : undefined}>
            <span className="amb-stappen-n amb-num" aria-hidden="true">
              {s.nr}
            </span>
            <div>
              <h3>{s.titel}</h3>
              <p>{s.tekst}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="amb-stappen-pane" role="group" aria-label={schermLabel}>
        <span className="amb-stappen-pill">{label}</span>
        {stappen.map((s, i) => (
          <div key={s.nr} className={['amb-stappen-scr', i === actief && 'is-on'].filter(Boolean).join(' ')} aria-hidden={i !== actief}>
            <AppGsm shot={s.shot.slug} alt={s.shot.alt} crop="top" sizes="300px" />
          </div>
        ))}
      </div>
    </div>
  )
}
