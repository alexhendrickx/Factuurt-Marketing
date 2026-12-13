import { bas as copy } from '@/content/bas'

/** What Bas holds: nothing, his phone, or a sheet of paper. */
export type BasHold = 'plain' | 'phone' | 'paper'

const VIEW_W = 250
const VIEW_H = 320

/** Rendered width of the figure for a rendered height (the viewBox is 250 x 320). */
export function basWidth(height: number): number {
  return Math.round((height * VIEW_W) / VIEW_H)
}

/**
 * The one place Bas is drawn (port of the mockup's `AMB.bas`, mascot with helmet and green shirt).
 * Colours come from classes in Bas.css. The arm group is `.amb-bas-arm`: JS rotates it around
 * (40 52) through its `transform` attribute. Returns an inline svg string with no user input in it.
 */
export function basSvg(hold: BasHold, size: number): string {
  const arm =
    `<g class="amb-bas-arm" transform="rotate(0 40 52)">` +
    `<path class="amb-bas-s-shirt" d="M40 52 L98 96" stroke-width="24" stroke-linecap="round"/>` +
    `<circle class="amb-bas-f-skin" cx="102" cy="100" r="15"/>` +
    (hold === 'phone'
      ? `<rect class="amb-bas-f-ink amb-bas-s-white" x="92" y="64" width="34" height="58" rx="7" stroke-width="3"/>`
      : '') +
    (hold === 'paper'
      ? `<rect class="amb-bas-f-white amb-bas-s-edge" x="90" y="70" width="52" height="64" rx="4" stroke-width="3"/>`
      : '') +
    `</g>`
  const body =
    `<g class="amb-bas-body">` +
    `<path class="amb-bas-s-ink" d="M-26 150 V232 M26 150 V232" stroke-width="26" stroke-linecap="round"/>` +
    `<rect class="amb-bas-f-shirt" x="-52" y="20" width="104" height="150" rx="30"/>` +
    `<path class="amb-bas-s-shirt" d="M-40 52 L-74 118" stroke-width="24" stroke-linecap="round"/>` +
    arm +
    `<circle class="amb-bas-f-skin" cx="0" cy="-26" r="44"/>` +
    `<path class="amb-bas-f-helm" d="M-48 -34 A48 48 0 0 1 48 -34 Z"/>` +
    `<rect class="amb-bas-f-helm" x="-56" y="-38" width="112" height="12" rx="6"/>` +
    `<circle class="amb-bas-f-ink" cx="-15" cy="-18" r="5"/><circle class="amb-bas-f-ink" cx="15" cy="-18" r="5"/>` +
    `</g>`
  return (
    `<svg class="amb-bas-svg" viewBox="-90 -80 ${VIEW_W} ${VIEW_H}" width="${basWidth(size)}" height="${size}" ` +
    `role="img" aria-label="${copy.label}" focusable="false">${body}</svg>`
  )
}
