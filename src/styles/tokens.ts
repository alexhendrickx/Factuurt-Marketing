/**
 * TS mirror of the colour tokens that `next/og` images need (ImageResponse cannot read CSS
 * variables). Values must equal `tokens.css`; `__tests__/tokens.test.ts` checks that.
 */
export const tokens = {
  primary: '#1a4731',
  primaryHover: '#15392a',
  primaryDim: '#e8f4ed',
  surface: '#fff',
} as const
