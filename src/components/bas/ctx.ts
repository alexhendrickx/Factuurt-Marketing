import { inOut, type Fig } from './figure'

export type MomentName = 'hero' | 'hoe' | 'marge' | 'demo'

interface Tracked {
  fig: Fig
  /** The box that counts as "in view" for this figure. */
  ref: Element
  /** The elements that fade when another figure is newer. */
  fx: HTMLElement[]
  live: boolean
  inView: boolean
  faded: boolean
  since: number
}

const FADE_OUT = 'amb-bas-x'
const FADE_IN = 'amb-bas-t'

/**
 * Everything the four moments share: one figure on screen at a time, the `amb-bas-play` events,
 * tweens, observers and timers. `dispose()` undoes all of it, so the route can start again
 * (Fast Refresh, StrictMode) without a second figure or a second event.
 */
export class BasCtx {
  readonly reduce: boolean
  private dead = false
  private readonly tracked: Tracked[] = []
  private readonly relayouts: (() => void)[] = []
  private readonly undo: (() => void)[] = []

  constructor(reduce: boolean) {
    this.reduce = reduce
  }

  // ---- lifetime ----
  /** Remember a node we added to the page, so `dispose()` removes it. */
  own<T extends Element>(node: T): T {
    this.undo.push(() => node.remove())
    return node
  }

  later(fn: () => void, ms: number): void {
    const id = window.setTimeout(() => {
      if (!this.dead) fn()
    }, ms)
    this.undo.push(() => window.clearTimeout(id))
  }

  listen<K extends keyof WindowEventMap>(type: K, fn: () => void, passive = false): void {
    window.addEventListener(type, fn, { passive })
    this.undo.push(() => window.removeEventListener(type, fn))
  }

  every(fn: () => void, ms: number): void {
    const id = window.setInterval(fn, ms)
    this.undo.push(() => window.clearInterval(id))
  }

  watchAttrs(el: Element, filter: string[], fn: () => void, subtree = false): void {
    const mo = new MutationObserver(fn)
    mo.observe(el, { attributes: true, attributeFilter: filter, subtree })
    this.undo.push(() => mo.disconnect())
  }

  /** Observer for the whole page body (layout shifts); called through the same debounce as resize. */
  watchSize(fn: () => void): void {
    if (!window.ResizeObserver) return
    const ro = new ResizeObserver(fn)
    ro.observe(document.body)
    this.undo.push(() => ro.disconnect())
  }

  dispose(): void {
    this.dead = true
    this.undo.splice(0).forEach((f) => f())
    this.tracked.length = 0
    this.relayouts.length = 0
  }

  /** Run `cb` once when `k` of `el` (or of the viewport height) is in view. */
  half(el: Element, cb: () => void, k = 0.5): void {
    if (!('IntersectionObserver' in window)) {
      cb()
      return
    }
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          const big = e.rootBounds && e.intersectionRect.height >= k * e.rootBounds.height
          if (e.isIntersecting && (e.intersectionRatio >= k || big)) {
            io.disconnect()
            if (!this.dead) cb()
          }
        })
      },
      { threshold: [0, 0.25, 0.5, 0.75, 0.85, 1] },
    )
    io.observe(el)
    this.undo.push(() => io.disconnect())
  }

  /** A finite tween over `ms` ms; resolves when done (never, once disposed). */
  tween(ms: number, fn: (p: number) => void, ease: ((p: number) => number) | null = null): Promise<void> {
    return new Promise((res) => {
      const t0 = performance.now()
      const step = (t: number) => {
        if (this.dead) return
        const p = Math.min(1, Math.max(0, (t - t0) / ms))
        fn(ease ? ease(p) : p)
        if (p < 1) requestAnimationFrame(step)
        else res()
      }
      step(t0)
    })
  }

  armTo(f: Fig, a: number, b: number, ms: number): Promise<void> {
    return this.tween(ms, (p) => f.arm(a + (b - a) * p), inOut)
  }

  // ---- events and re-layout ----
  /** The moment started: tell the check scripts. Never under reduced motion. */
  fire(name: MomentName | string): void {
    if (this.reduce || this.dead) return
    document.dispatchEvent(new CustomEvent('amb-bas-play', { detail: name }))
  }

  onRelayout(fn: () => void): void {
    this.relayouts.push(fn)
  }

  relayout(): void {
    this.relayouts.forEach((fn) => fn())
  }

  // ---- one figure on screen ----
  track(fig: Fig, ref?: Element, fx?: HTMLElement[]): void {
    this.own(fig.el)
    this.tracked.push({ fig, ref: ref ?? fig.el, fx: fx ?? [fig.el], live: false, inView: false, faded: false, since: 0 })
  }

  live(fig: Fig): void {
    const t = this.tracked.find((x) => x.fig === fig)
    if (t) t.live = true
    this.arbitrate()
  }

  private setFade(t: Tracked, on: boolean): void {
    if (t.faded === on) return
    t.faded = on
    t.fx.forEach((e) => {
      if (on) {
        e.classList.remove(FADE_IN)
        e.classList.add(FADE_OUT)
      } else {
        e.classList.add(FADE_IN)
        e.classList.remove(FADE_OUT)
        this.later(() => e.classList.remove(FADE_IN), 300)
      }
    })
  }

  /** The newest figure in view stays; the others fade out, and back in when alone. Never a replay. */
  arbitrate(): void {
    if (this.dead) return
    const now = performance.now()
    let best: Tracked | null = null
    for (const t of this.tracked) {
      let inView = false
      if (t.live) {
        const r = t.ref.getBoundingClientRect()
        inView = r.width > 0 && r.bottom > 2 && r.top < innerHeight - 2 && r.right > 2 && r.left < innerWidth - 2
      }
      if (inView && !t.inView) t.since = now
      t.inView = inView
      if (inView && (!best || t.since >= best.since)) best = t
    }
    this.tracked.forEach((t) => this.setFade(t, t.inView && t !== best))
  }
}
