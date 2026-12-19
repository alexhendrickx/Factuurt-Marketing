import { formatCount } from '@/lib/motion'
import type { BasCtx } from './ctx'
import { Fig, boxIn, figureHeight, out, textBoxIn } from './figure'

const anchor = (name: string) => document.querySelector<HTMLElement>(`[data-bas-anchor="${name}"]`)
const find = (root: ParentNode, sel: string) => root.querySelector<HTMLElement>(sel)

// ---- 1. marge: lands next to the percentage (flies up on tablet and desktop) ----
export function marge(c: BasCtx): void {
  const root = find(document, '.amb-marge')
  const an = root && find(root, '[data-bas-anchor="marge"]')
  const card = an?.closest<HTMLElement>('.mk-strip')
  const stage = root && find(root, '.amb-mk-som')
  const big = card && find(card, '.mk-big')
  const pc = card && find(card, '.mk-pc')
  const sl = card && find(card, '.mk-sl')
  if (!card || !stage || !big || !pc || !sl) return
  const host = c.own(document.createElement('div'))
  host.className = 'amb-bas-layer'
  card.appendChild(host)
  const f = new Fig(host, ['paper'], figureHeight(), 2)
  const g = { y0: 0 }
  c.track(f)

  // The numbers count up from 0: measure them at their final text (set and restored inside one frame, nothing paints).
  const measure = () => {
    const ns = Array.from(card.querySelectorAll<HTMLElement>('[data-count]'))
    const old = ns.map((n) => n.textContent)
    ns.forEach((n) => (n.textContent = formatCount(Number(n.dataset.count), Number(n.dataset.dec ?? 0))))
    const bigBox = boxIn(big, host)
    const m = { pcR: textBoxIn(pc, host).r, slR: textBoxIn(sl, host).r, bigL: bigBox.l, bigT: bigBox.t }
    ns.forEach((n, i) => (n.textContent = old[i]))
    return m
  }
  const layout = (): void => {
    const w = card.clientWidth
    const ch = card.clientHeight
    const grid = getComputedStyle(card).display === 'grid'
    let h = window.innerWidth >= 768 ? Math.min(90, figureHeight()) : figureHeight()
    let s = h / 320
    const M = measure()
    const need = 228 * s + 16
    let cx: number
    let fy: number
    let flip = true
    if (w - 12 - M.pcR >= need) {
      cx = Math.min(w - 12 - 86 * s, M.pcR + 40 + 142 * s)
      fy = ch - 10
      h = Math.min(h, ch - 20)
    } else if (grid && M.bigL - M.slR >= need) {
      flip = false
      cx = (M.slR + M.bigL) / 2 + ((86 - 142) * s) / 2
      fy = ch - 10
      h = Math.min(h, ch - 20)
    } else {
      // Top-right corner of the card, right of the label, above the number.
      fy = Math.max(44, M.bigT - 4)
      h = Math.max(40, Math.min(h, fy - 6))
      s = h / 320
      cx = w - 14 - 86 * s
    }
    f.setHeight(h)
    f.put(cx, fy)
    g.y0 = ch - fy + h + 16
    f.flip(flip)
  }
  layout()
  c.onRelayout(layout)
  if (c.reduce) {
    f.arm(-25)
    f.move(0, 0, 1)
    c.live(f)
    return
  }
  f.hide()
  f.arm(-30)
  const run = (): void => {
    c.fire('marge')
    layout()
    c.live(f)
    const phone = window.innerWidth < 768
    // Phone: drop into the corner from above, never through the numbers.
    void c
      .tween(
        phone ? 600 : 720,
        (p) => {
          if (phone) f.move(0, -18 * (1 - p), Math.min(1, p * 3))
          else f.move(-10 * (1 - p), g.y0 * (1 - p) - 28 * Math.sin(Math.PI * p), Math.min(1, p * 5))
        },
        out,
      )
      .then(() => {
        f.move(0, 0, 1)
        if (phone) return
        return c.armTo(f, -30, -62, 220).then(() => c.armTo(f, -62, -25, 260))
      })
  }
  // The card fades in with the stage (is-go): start the flight only once it is visible, or it plays unseen.
  const seen = () => {
    let o = 1
    for (let e: Element | null = card; e && e.nodeType === 1; e = e.parentElement) o *= Number(getComputedStyle(e).opacity)
    return o
  }
  let shown = false
  let timer = false
  const go = (): void => {
    if (timer || !shown || !stage.classList.contains('is-go')) return
    timer = true
    const t0 = performance.now()
    const poll = () => {
      if (seen() >= 0.95 || performance.now() - t0 > 2000) run()
      else c.later(poll, 50)
    }
    poll()
  }
  c.half(
    card,
    () => {
      shown = true
      go()
    },
    0.5,
  )
  c.watchAttrs(stage, ['class'], go)
  go()
}

// ---- 2. demo: cheers once in a mint circle on the panel's top-right corner ----
export function demo(c: BasCtx): void {
  const a = anchor('r6-demo')
  const panel = a?.parentElement
  const inp = panel && (find(panel, 'label') ?? find(panel, 'input'))
  if (!a || !panel || !inp) return
  const ring = c.own(document.createElement('div'))
  ring.className = 'amb-bas-c'
  a.appendChild(ring)
  const f = new Fig(ring, ['plain'], 60, 1)
  c.track(f, ring, [ring])
  // The gap between the copy and the panel is 40 px: the lead sits in the head column, not beside the panel.
  const gap = 40
  const layout = (): void => {
    const phone = window.innerWidth < 768
    const d = Math.max(50, Math.min(phone ? 64 : 140, inp.offsetTop - 3 + (gap - 8)))
    const ov = phone ? 6 : 18
    ring.style.width = ring.style.height = `${d}px`
    ring.style.left = `${panel.clientWidth - d + ov}px`
    ring.style.top = `${-Math.max(0, Math.min(gap - 8, d / 2))}px`
    const h = Math.round(d * 0.8)
    f.setHeight(h)
    f.put(d / 2, d * 0.9)
  }
  layout()
  f.flip(false)
  c.onRelayout(layout)
  if (c.reduce) {
    f.arm(-45)
    f.move(0, 0, 1)
    c.live(f)
    return
  }
  ring.style.opacity = '0'
  f.arm(0)
  const run = (): void => {
    c.fire('demo')
    layout()
    c.live(f)
    const phone = window.innerWidth < 768
    ring.style.opacity = '1'
    void c
      .tween(
        phone ? 560 : 360,
        (p) => {
          ring.style.transform = `scale(${(0.6 + 0.4 * p).toFixed(3)})`
          ring.style.opacity = String(Math.min(1, p * 3))
          if (phone) f.arm(-60 * p)
        },
        out,
      )
      .then(() => {
        ring.style.transform = ''
        if (phone) {
          f.arm(-45)
          return
        }
        return c.armTo(f, 0, -78, 240).then(() =>
          c
            .tween(360, (p) => f.move(0, -10 * Math.sin(Math.PI * p)))
            .then(() => {
              f.move(0, 0)
              return c.armTo(f, -78, -45, 260)
            }),
        )
      })
  }
  c.half(panel, () => c.later(run, 450))
}
