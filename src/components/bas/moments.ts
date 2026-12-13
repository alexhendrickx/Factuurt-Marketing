import { formatCount } from '@/lib/motion'
import type { BasCtx } from './ctx'
import { Fig, boxIn, figureHeight, inOut, out, textBoxIn } from './figure'

const anchor = (name: string) => document.querySelector<HTMLElement>(`[data-bas-anchor="${name}"]`)
const find = (root: ParentNode, sel: string) => root.querySelector<HTMLElement>(sel)

// ---- 1. hero: comes out from behind the factuur (desktop) or stands next to the CTA (phone) ----
export function hero(c: BasCtx): void {
  const a = anchor('r6-hero')
  const stage = a?.parentElement
  if (!a || !stage) return
  const sheet = find(stage, '.amb-hero-sw .amb-doc-f')
  const card = find(stage, '.amb-mk-hero')
  const stack = find(stage, '.amb-hero-sw')
  if (!sheet || !card || !stack) return
  const back = find(stage, '.amb-hero-sw .amb-doc-w') ?? sheet
  const f = new Fig(a, ['plain'], figureHeight('hero'), 1)
  const g = { sx: 0, desk: true }
  let ready = false
  c.track(f)

  const layout = (): void => {
    const desk = getComputedStyle(stack).position === 'absolute'
    const m = boxIn(card, a)
    let h: number
    let cx: number
    let fy: number
    if (desk) {
      const b = boxIn(back, a)
      h = Math.min(figureHeight('hero'), Math.max(56, m.t - 10))
      const s = h / 320
      cx = b.l / 2 + ((86 - 117) * s) / 2
      fy = m.t - 2
      g.sx = b.l + 6 + 117 * s - cx
    } else {
      // Phone: the free spot right of the CTA button or beside the link, inside the first screen.
      const root = stage.closest('.amb-hero') ?? stage
      const bt = find(root, '.amb-hero-acts .amb-btn')
      const lk = find(root, '.amb-hero-acts .amb-link')
      const B = bt ? boxIn(bt, a) : { r: 0, t: -120, b: -70 }
      const L = lk ? boxIn(lk, a) : B
      const aw = a.clientWidth
      const left = Math.max(B.r, L.t < B.b ? L.r : 0) + 14
      const top = B.t
      const bot = Math.max(B.b, L.b) - 6
      h = Math.min(72, Math.max(44, bot - top - 4))
      const s = h / 320
      cx = Math.min(aw - 14 - 117 * s, Math.max(left + 86 * s, (left + aw - 14) / 2))
      fy = bot
      g.sx = aw - cx + 40
    }
    g.desk = desk
    f.setHeight(h)
    f.put(cx, fy)
  }
  const endPose = (): void => {
    layout()
    f.flip(!g.desk)
    f.arm(-20)
    f.move(0, 0, 1)
    c.live(f)
  }
  c.onRelayout(() => {
    if (ready) layout()
  })
  if (c.reduce) {
    endPose()
    ready = true
    return
  }
  f.hide()
  const run = (): void => {
    c.fire('hero')
    layout()
    c.live(f)
    f.flip(true)
    f.arm(g.desk ? 0 : -20)
    f.move(g.sx, 0, 1)
    void c.tween(g.desk ? 800 : 560, (p) => f.move(g.sx * (1 - p), 0), out).then(() => {
      ready = true
      f.move(0, 0)
      if (!g.desk) return
      f.flip(false)
      return c.armTo(f, 0, -38, 240).then(() => c.armTo(f, -38, -20, 260))
    })
  }
  // HeroStage lifts the sheet (is-ps) and the card (is-pm) first; Bas follows once both are down.
  const cl = stage.classList
  const held = () => cl.contains('is-ps') || cl.contains('is-pm')
  let started = false
  const start = () => {
    if (started || held()) return
    started = true
    c.later(run, 500)
  }
  if (held()) c.watchAttrs(stage, ['class'], start)
  else {
    started = true
    c.later(run, 800)
  }
}

// ---- 2. hoe: holds out his phone at the werkbon (stage on desktop, end of the phone sheet on a tablet) ----
export function hoe(c: BasCtx): void {
  const root = find(document, '.amb-hoe')
  const a = root && find(root, '[data-bas-anchor="r6-hoe"]')
  const cols = root && find(root, '.amb-hoe-cols')
  const steps = root ? Array.from(root.querySelectorAll<HTMLElement>('[data-hoe-step]')) : []
  if (!root || !a || !cols || steps.length < 2) return
  const ph = find(steps[1], '.amb-hoe-ph')
  const f = new Fig(a, ['plain', 'phone'], figureHeight('hoe'), 5)
  let wrap: HTMLElement | null = null
  let host: Element = a
  let ready = false
  let level = 0
  c.track(f)
  const isDesk = () => a.offsetWidth > 0

  // The host follows the layout: the stage anchor on desktop, a zero-height wrapper of ours at the end of the phone sheet.
  const rehost = (): boolean => {
    let want: Element | null = a
    if (!isDesk()) {
      if (ph && !wrap) {
        wrap = c.own(document.createElement('div'))
        wrap.className = 'amb-bas-z'
        ph.appendChild(wrap)
      }
      want = ph ? wrap : null
    }
    if (!want) return false
    if (host !== want || f.el.parentNode !== want) {
      host = want
      want.appendChild(f.el)
      return true
    }
    return false
  }
  const layout = (): boolean => {
    const moved = rehost()
    const d = isDesk()
    const h = figureHeight('hoe')
    const s = h / 320
    const E = d ? { r: a.clientWidth, b: a.clientHeight } : ph && boxIn(ph, host)
    if (!E) return false
    f.setHeight(h)
    f.put(d ? E.r - 6 - 86 * s : E.r - 22 - 86 * s, E.b - 8)
    return moved
  }
  const endFor = (i: number): void => {
    f.pose(i >= 1 ? 'phone' : 'plain')
    f.arm(i >= 1 ? -20 : 0)
  }
  f.flip(true)
  rehost()
  const step = () => Number(cols.dataset.step ?? 0)
  const watch = (cb: (i: number) => void): void => {
    c.watchAttrs(cols, ['data-step'], () => {
      const i = step()
      if (i > level) {
        level = i
        cb(i)
      }
    })
  }
  c.onRelayout(() => {
    if (ready && layout()) {
      endFor(level)
      f.move(0, 0, 1)
    }
  })
  if (c.reduce) {
    layout()
    endFor(0)
    f.move(0, 0, 1)
    ready = true
    c.live(f)
    watch(endFor)
    return
  }
  f.hide()
  let waved = false
  const wave = (): Promise<void> => {
    c.fire('hoe')
    f.pose('plain')
    f.arm(0)
    return c
      .tween(
        560,
        (p) => {
          const k = Math.sin(Math.PI * p)
          f.move(-18 * k, 0)
          f.arm(-60 * k)
        },
        inOut,
      )
      .then(() => {
        f.pose('phone')
        return c.armTo(f, 0, -20, 260)
      })
  }
  const phoneMove = (): void => {
    if (ready) return
    c.fire('hoe')
    layout()
    endFor(level)
    ready = true
    c.live(f)
    void c.tween(560, (p) => f.move(0, 26 * (1 - p), p), out)
  }
  watch((i) => {
    if (!isDesk()) {
      if (ready) {
        layout()
        endFor(i)
        f.move(0, 0, 1)
      }
      return
    }
    if (i >= 1 && !waved) {
      waved = true
      void wave()
    }
  })
  c.half(a, () => {
    if (ready) return
    layout()
    ready = true
    c.live(f)
    void c.tween(380, (p) => f.move(0, 14 * (1 - p), p), out)
  })
  if (ph) c.half(ph, () => !isDesk() && phoneMove(), 0.8)
}

// ---- 3. marge: lands next to the percentage (flies up with the werkbon on tablet and desktop) ----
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
  const f = new Fig(host, ['paper'], figureHeight('marge'), 2)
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
    let h = window.innerWidth >= 768 ? Math.min(90, figureHeight('marge')) : figureHeight('marge')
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

// ---- 4. demo: cheers once in a mint circle on the panel's top-right corner ----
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
