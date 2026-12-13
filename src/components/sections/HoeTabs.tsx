'use client'
import { useRef, useState, type KeyboardEvent } from 'react'
import type { HoeStap } from '@/content/hoe'
import { Document } from '@/components/ui/Document'

/**
 * Phone only (pattern C, owner 2026-12-13): one summary sheet at a time behind WAI-ARIA tabs.
 * Arrow keys, Home and End move between tabs; only the selected tab is in the tab order.
 */
export function HoeTabs({ stappen, label }: { stappen: HoeStap[]; label: string }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (i: number) => {
    const n = stappen.length
    const next = (i + n) % n
    setActive(next)
    tabs.current[next]?.focus()
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: stappen.length - 1,
    }
    if (!(e.key in keys)) return
    e.preventDefault()
    select(keys[e.key])
  }

  return (
    <div className="amb-hoe-tabs">
      <div className="amb-hoe-seg" role="tablist" aria-label={label} onKeyDown={onKey}>
        {stappen.map((s, i) => (
          <button
            key={s.doc}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`amb-hoe-tab-${s.doc}`}
            aria-selected={i === active}
            aria-controls={`amb-hoe-panel-${s.doc}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {s.titel}
          </button>
        ))}
      </div>
      {stappen.map((s, i) => (
        <div
          key={s.doc}
          className="amb-hoe-panel"
          role="tabpanel"
          id={`amb-hoe-panel-${s.doc}`}
          aria-labelledby={`amb-hoe-tab-${s.doc}`}
          hidden={i !== active}
        >
          <p className="amb-hoe-cap">
            {s.nr}. {s.samenvatting}
          </p>
          <Document kind={s.doc} variant="samenvatting" />
        </div>
      ))}
    </div>
  )
}
