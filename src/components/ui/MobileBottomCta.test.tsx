import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { MobileBottomCta } from './MobileBottomCta'

// Static render only (no DOM): the initial state is visible. The hide-on-#beta
// behaviour lives in an effect and is covered by the browser check.
describe('MobileBottomCta', () => {
  it('renders visible and focusable by default', () => {
    const html = renderToStaticMarkup(<MobileBottomCta />)
    expect(html).toContain('md:hidden')
    expect(html).toContain('aria-hidden="false"')
    expect(html).not.toContain('inert')
    expect(html).not.toContain('translate-y-full')
  })
})
