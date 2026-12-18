/** Shared motion helpers for the one-pager. */

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Belgian number format used by the count-up: 1360 -> "1.360", (28, 1) -> "28,0". */
export function formatCount(n: number, decimals = 0): string {
  return n.toLocaleString('nl-BE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}
