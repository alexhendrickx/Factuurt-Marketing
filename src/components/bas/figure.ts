import { basSvg, basWidth, type BasHold } from './bas'

export interface Box {
  l: number
  t: number
  r: number
  b: number
  w: number
  h: number
}

export const out = (p: number) => 1 - Math.pow(1 - p, 3)
export const inOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2)

/** Box of `el` relative to the top-left of `ref`. */
export function boxIn(el: Element, ref: Element): Box {
  const a = el.getBoundingClientRect()
  const b = ref.getBoundingClientRect()
  return { l: a.left - b.left, t: a.top - b.top, r: a.right - b.left, b: a.bottom - b.top, w: a.width, h: a.height }
}

/** Like `boxIn`, but around the text lines of `el` only (the box of a number, not its flex cell). */
export function textBoxIn(el: Element, ref: Element): Box {
  const range = document.createRange()
  range.selectNodeContents(el)
  const rects = Array.from(range.getClientRects()).filter((r) => r.width > 1)
  if (!rects.length) return boxIn(el, ref)
  const o = ref.getBoundingClientRect()
  const l = Math.min(...rects.map((r) => r.left)) - o.left
  const r = Math.max(...rects.map((x) => x.right)) - o.left
  const t = Math.min(...rects.map((x) => x.top)) - o.top
  const b = Math.max(...rects.map((x) => x.bottom)) - o.top
  return { l, t, r, b, w: r - l, h: b - t }
}

/** Figure height by moment and viewport: 72 (marge 64) on a phone, 104 on a tablet, 140 (120) on desktop. */
export function figureHeight(kind: 'hero' | 'hoe' | 'marge'): number {
  const w = window.innerWidth
  if (w < 768) return kind === 'marge' ? 64 : 72
  if (w < 960) return 104
  return kind === 'hero' ? 140 : 120
}

/** Hero, hoe, marge and demo on tablet and desktop; hero and demo on a phone (owner-approved b8 set). */
export function momentsFor(width: number): readonly ('hero' | 'hoe' | 'marge' | 'demo')[] {
  return width < 768 ? ['hero', 'demo'] : ['hero', 'hoe', 'marge', 'demo']
}

/** Bas has his body centred at 36 % of his width and his feet at 101.56 % of his height. */
const FOOT_X = 0.36
const FOOT_Y = 1.0156

/** One figure: wrapper (position and motion) > inner (flip) > one svg per pose. */
export class Fig {
  readonly el = document.createElement('div')
  private readonly inner = document.createElement('div')
  private readonly svgs = new Map<BasHold, SVGSVGElement>()
  private cur: BasHold
  private angle = 0
  height: number

  constructor(parent: Element, poses: readonly BasHold[], height: number, z: number) {
    this.el.className = 'amb-bas-f'
    this.el.style.zIndex = String(z)
    this.inner.className = 'amb-bas-i'
    this.el.appendChild(this.inner)
    for (const p of poses) {
      const t = document.createElement('template')
      t.innerHTML = basSvg(p, height)
      const svg = t.content.firstElementChild as SVGSVGElement
      this.svgs.set(p, svg)
      this.inner.appendChild(svg)
    }
    this.cur = poses[0]
    this.svgs.get(this.cur)?.classList.add('is-on')
    this.height = height
    parent.appendChild(this.el)
    this.setHeight(height)
  }

  setHeight(h: number): void {
    this.height = h
    this.el.style.height = `${h}px`
    this.el.style.width = `${basWidth(h)}px`
  }

  /** Put his feet at (cx, fy) in the parent's coordinates. */
  put(cx: number, fy: number): void {
    this.el.style.left = `${(cx - (FOOT_X * this.height * 250) / 320).toFixed(1)}px`
    this.el.style.top = `${(fy - FOOT_Y * this.height).toFixed(1)}px`
  }

  arm(a: number): void {
    this.angle = a
    this.svgs.get(this.cur)?.querySelector('.amb-bas-arm')?.setAttribute('transform', `rotate(${a.toFixed(1)} 40 52)`)
  }

  pose(n: BasHold): void {
    this.svgs.get(this.cur)?.classList.remove('is-on')
    this.cur = n
    this.svgs.get(n)?.classList.add('is-on')
    this.arm(this.angle)
  }

  flip(on: boolean): void {
    this.inner.style.transform = on ? 'scaleX(-1)' : ''
  }

  move(x: number, y: number, opacity?: number): void {
    this.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`
    if (opacity != null) this.el.style.opacity = String(opacity)
  }

  hide(): void {
    this.el.style.opacity = '0'
  }
}
