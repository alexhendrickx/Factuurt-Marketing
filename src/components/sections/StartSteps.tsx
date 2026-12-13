'use client'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { StartContent } from '@/content/start'
import { CallVisual, FormVisual, OfferteVisual, WerkbonVisual } from './StartVisuals'

const DESKTOP_QUERY = '(min-width: 900px)'
/** A step takes over once its top is past this share of the screen height. */
const TAKEOVER = 0.35

function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}
const useDesktop = () =>
  useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  )

/** The Bas mascot mounts here later; exactly one anchor exists, in the visible layout. */
const BasAnchor = () => <div className="amb-start-bas" data-bas-anchor="start" aria-hidden="true" />

function Visual({ content, index, on, stage }: { content: StartContent; index: number; on: boolean; stage: boolean }) {
  if (index === 0) return <FormVisual content={content} on={on} tabIndex={stage ? -1 : undefined} />
  if (index === 1) return <CallVisual content={content} on={on} />
  if (index === 2) return <OfferteVisual content={content} on={on} />
  return <WerkbonVisual content={content} on={on} showVoorbeeld={stage} />
}

function StepText({ step }: { step: StartContent['steps'][number] }) {
  return (
    <p>
      {step.title}
      {step.note && <small>{step.note}</small>}
    </p>
  )
}

/**
 * The four steps. Phone and tablet: one visual under each step, played once when it is mostly on
 * screen. From 900 px: the texts scroll, one sticky stage swaps its visual with the active step.
 */
export function StartSteps({ content }: { content: StartContent }) {
  const desktop = useDesktop()
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState<boolean[]>([false, false, false, false])
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])
  const visRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!desktop) return
    let ticking = false
    const update = () => {
      ticking = false
      let next = 0
      stepRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < window.innerHeight * TAKEOVER) next = i
      })
      setActive(next)
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [desktop])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setSeen([true, true, true, true])
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const i = visRefs.current.indexOf(e.target as HTMLDivElement)
          setSeen((s) => s.map((v, j) => v || j === i))
          io.unobserve(e.target)
        }),
      { threshold: 0.55 },
    )
    visRefs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <ol className="amb-start-seq">
        {content.steps.map((step, i) => (
          <li className="amb-start-vs" key={step.title}>
            <div className="amb-start-vh">
              <span className="amb-start-n amb-num">{i + 1}</span>
              <StepText step={step} />
            </div>
            <div
              className="amb-start-vis"
              ref={(el) => {
                visRefs.current[i] = el
              }}
            >
              <Visual content={content} index={i} on={seen[i]} stage={false} />
              {i === 3 && !desktop && <BasAnchor />}
            </div>
          </li>
        ))}
      </ol>
      <div className="amb-start-cols">
        <ol className="amb-start-steps">
          {content.steps.map((step, i) => (
            <li
              className={i === active ? 'amb-start-step act' : 'amb-start-step'}
              key={step.title}
              ref={(el) => {
                stepRefs.current[i] = el
              }}
            >
              <div>
                <span className="amb-start-n amb-num">{i + 1}</span>
                <StepText step={step} />
              </div>
            </li>
          ))}
        </ol>
        <div className="amb-start-stagecol">
          <div className={active === 3 ? 'amb-start-stage s4' : 'amb-start-stage'}>
            <div className="amb-start-faces" aria-hidden="true">
              {content.steps.map((step, i) => (
                <div className={i === active ? 'amb-start-face on' : 'amb-start-face'} key={step.title}>
                  <Visual content={content} index={i} on={i === active} stage />
                </div>
              ))}
            </div>
            {desktop && <BasAnchor />}
          </div>
        </div>
      </div>
    </>
  )
}
