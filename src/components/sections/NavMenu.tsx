'use client'
import { useEffect, useRef, useState } from 'react'
import type { NavLink } from '@/content/nav'

const PANEL_ID = 'amb-nav-panel'
/** Same breakpoint as Nav.css: from here the link row replaces the menu. */
const DESKTOP_QUERY = '(min-width: 900px)'
/** Elements that make the sticky demo button redundant while they are on screen. */
const CTA_TARGETS = '[data-hero-cta], #demo form, .amb-start-go' // review #1: Start's card button counts too

interface Props {
  links: NavLink[]
  buttonLabel: string
  panelLabel: string
}

/** Menu toggle and panel, plus the two header effects that need the browser. */
export function NavMenu({ links, buttonLabel, panelLabel }: Props) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const header = buttonRef.current?.closest('header')
    if (!header) return
    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY)
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const targets = document.querySelectorAll(CTA_TARGETS)
    if (!targets.length || !('IntersectionObserver' in window)) return
    const root = document.documentElement
    const visible = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)))
      root.classList.toggle('amb-cta-off', visible.size > 0)
    })
    targets.forEach((t) => io.observe(t))
    return () => {
      io.disconnect()
      root.classList.remove('amb-cta-off')
    }
  }, [])

  return (
    <>
      <button
        ref={buttonRef}
        className="amb-nav-mb"
        type="button"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={buttonLabel}
        onClick={() => setOpen((o) => !o)}
      >
        <svg className="amb-i amb-nav-open" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg className="amb-i amb-nav-close" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
      <nav
        className={open ? 'amb-nav-panel is-open' : 'amb-nav-panel'}
        id={PANEL_ID}
        aria-label={panelLabel}
        onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}
      >
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </>
  )
}
