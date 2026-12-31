import { expect, test, type Page } from '@playwright/test'

const STUB = 'http://127.0.0.1:3199'
const WIDTHS = [375, 768, 1024, 1280, 1440, 1920] as const

/** Scroll the whole page once so every reveal and count-up has run. */
async function scrollThrough(page: Page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight)
  const vh = page.viewportSize()?.height ?? 800
  for (let y = 0; y < h; y += Math.round(vh * 0.7)) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(60)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
}

async function overflow(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
}

/** Visible links, buttons, summaries and inputs whose hit area is under 44 px in either direction. */
async function smallTargets(page: Page) {
  return page.evaluate(() => {
    const out: string[] = []
    const els = document.querySelectorAll<HTMLElement>('a, button, summary, input:not([type=hidden]), [role=button]')
    for (const el of els) {
      if (el.closest('[aria-hidden="true"], .amb-demoform-hp')) continue
      const r = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      if (r.width === 0 || r.height === 0 || cs.visibility === 'hidden' || cs.display === 'none') continue
      // A radio or checkbox counts through its label, the element the user taps.
      const box = el instanceof HTMLInputElement && el.type === 'radio' ? (el.closest('label') ?? el).getBoundingClientRect() : r
      // Inline text links inside a sentence follow WCAG 2.5.8's inline exception.
      const inline = el.tagName === 'A' && cs.display === 'inline'
      if (!inline && (box.height < 43.5 || box.width < 43.5)) {
        out.push(`${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40)}" ${Math.round(box.width)}x${Math.round(box.height)}`)
      }
    }
    return out
  })
}

for (const width of WIDTHS) {
  test.describe(`${width} px`, () => {
    test.use({ viewport: { width, height: width < 768 ? 812 : 900 } })

    test('no horizontal scroll, one h1, no console errors', async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (e) => errors.push(String(e)))
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
      await page.goto('/')
      await expect(page.locator('h1')).toHaveCount(1)
      await scrollThrough(page)
      expect(await overflow(page)).toBeLessThanOrEqual(0)
      expect(errors).toEqual([])
    })

    test('no horizontal scroll with reduced motion', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto('/')
      expect(await overflow(page)).toBeLessThanOrEqual(0)
    })

    test('every tap target is at least 44 px, with the menu and the FAQ open', async ({ page }) => {
      await page.goto('/')
      await scrollThrough(page)
      expect(await smallTargets(page)).toEqual([])

      const menu = page.locator('.amb-nav-mb')
      if (width < 900) {
        await menu.click()
        await expect(menu).toHaveAttribute('aria-expanded', 'true')
        expect(await smallTargets(page)).toEqual([])
        await page.keyboard.press('Escape')
        await expect(menu).toHaveAttribute('aria-expanded', 'false')
        await expect(menu).toBeFocused()
      } else {
        await expect(menu).toBeHidden()
      }

      const items = page.locator('#vragen details')
      const n = await items.count()
      expect(n).toBeGreaterThan(0)
      for (let i = 0; i < n; i++) await items.nth(i).locator('summary').click()
      await expect(items.first()).toHaveAttribute('open', '')
      expect(await smallTargets(page)).toEqual([])
    })
  })
}

test.describe('phone page (variant A, D-021)', () => {
  test.use({ viewport: { width: 375, height: 667 }, hasTouch: true })

  test('first screen shows the app picture and one demo button; the page stays under 4,100 px (D-027)', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    const first = await page.evaluate(() => {
      const vh = window.innerHeight
      const seen = (el: Element) => {
        const r = el.getBoundingClientRect()
        const cs = getComputedStyle(el)
        return r.width > 0 && r.height > 0 && r.top < vh && r.bottom > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && Number(cs.opacity) > 0.05
      }
      const img = document.querySelector<HTMLImageElement>('.amb-hero img')
      return {
        buttons: [...document.querySelectorAll('a.amb-btn, button.amb-btn')].filter(seen).length,
        picture: !!img && seen(img) && img.complete && img.naturalWidth > 0,
      }
    })
    expect(first).toEqual({ buttons: 1, picture: true })
    await expect(page.locator('.amb-hero figcaption')).toHaveText('Voorbeeld uit de app')

    await scrollThrough(page)
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(4100)
    expect(await overflow(page)).toBe(0)
  })

  test('the sticky demo button shows once the hero button is gone, and leads to the form', async ({ page }) => {
    await page.goto('/')
    const sticky = page.locator('.amb-nav-dm')
    await expect(sticky).toBeHidden()
    await page.locator('#hoe').scrollIntoViewIfNeeded()
    await expect(sticky).toBeVisible()
    await sticky.tap()
    await expect(page).toHaveURL(/#demo$/)
  })
})

/** Headline, a visible demo button and a loaded app picture inside the first screen. */
async function firstScreen(page: Page) {
  return page.evaluate(() => {
    const vh = window.innerHeight
    const seen = (el: Element | null) => {
      if (!el) return false
      const r = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      return r.width > 0 && r.height > 0 && r.top < vh && r.bottom > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'
    }
    const img = document.querySelector<HTMLImageElement>('.amb-hero img')
    return {
      headline: seen(document.querySelector('h1')),
      button: seen(document.querySelector('[data-hero-cta]')),
      picture: seen(img) && !!img?.complete && (img?.naturalWidth ?? 0) > 0,
    }
  })
}

test.describe('desktop page (D2, D-023)', () => {
  for (const [width, height] of [
    [1024, 900],
    [1280, 900],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
  ] as const) {
    test(`${width}x${height}: headline, button and app picture in the first screen; fan, facts and start show`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      await page.goto('/')
      await page.waitForLoadState('networkidle')
      expect(await firstScreen(page)).toEqual({ headline: true, button: true, picture: true })
      await expect(page.locator('.amb-waaier-z .amb-gsm')).toHaveCount(2)
      await expect(page.locator('.amb-waaier-z .amb-gsm').first()).toBeVisible()
      await expect(page.locator('.amb-mk-kort')).toBeVisible()
      await expect(page.locator('.amb-feiten li')).toHaveCount(4)
      await expect(page.locator('.amb-feiten')).toBeVisible()
      await expect(page.locator('#start')).toBeVisible()
      await expect(page.locator('.amb-rollen table')).toBeVisible()
      await expect(page.locator('.amb-hoe-rail')).toBeHidden()
      expect(await overflow(page)).toBeLessThanOrEqual(0)
    })
  }

  test('the screen beside the steps follows the step in the middle of the viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const steps = page.locator('.amb-stappen-list li')
    await expect(steps).toHaveCount(4)
    await expect(steps.first()).toHaveAttribute('aria-current', 'step')
    for (const i of [3, 1]) {
      await steps.nth(i).evaluate((el) => el.scrollIntoView({ block: 'center' }))
      await expect(steps.nth(i)).toHaveAttribute('aria-current', 'step')
      await expect(page.locator('.amb-stappen-scr').nth(i)).toHaveClass(/is-on/)
      await expect(page.locator('.amb-stappen-scr.is-on')).toHaveCount(1)
    }
    // The pane stays in view while the steps scroll (sticky).
    const pane = await page.locator('.amb-stappen-pane').boundingBox()
    expect(pane && pane.y >= 0 && pane.y < 900).toBe(true)
  })

  test('with reduced motion the screen swaps without a fade', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/')
    const scr = page.locator('.amb-stappen-scr').first()
    expect(await scr.evaluate((el) => getComputedStyle(el).transitionDuration)).toMatch(/^0s/)
    await page.locator('.amb-stappen-list li').nth(2).evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await expect(page.locator('.amb-stappen-scr').nth(2)).toHaveCSS('opacity', '1')
  })
})

test.describe('below 1024 px the desktop parts stay out', () => {
  for (const width of [375, 768, 1023]) {
    test(`${width} px: no fan phones, facts, roles table or start steps`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/')
      for (const sel of ['.amb-waaier-z', '.amb-feiten', '#start', '.amb-rollen', '.amb-stappen', '.amb-hero-hoe', '.amb-hero-lead']) {
        await expect(page.locator(sel).first(), sel).toBeHidden()
      }
      await expect(page.locator('.amb-hoe-rail')).toBeVisible()
    })
  }
})

test.describe('demo form', () => {
  test.use({ viewport: { width: 375, height: 812 } })

  test('empty submit marks the fields and sends nothing', async ({ page }) => {
    let posted = false
    page.on('request', (r) => r.url().endsWith('/api/demo') && (posted = true))
    await page.goto('/#demo')
    await page.getByRole('button', { name: 'Vraag een demo aan' }).last().click()
    await expect(page.locator('#demo [role=alert]')).toContainText('Vul de gemarkeerde velden in')
    await expect(page.locator('#demo-naam')).toHaveAttribute('aria-invalid', 'true')
    await expect(page.locator('#demo-naam')).toBeFocused()
    expect(posted).toBe(false)
  })

  test('a valid request goes through the real route to the local Resend stub', async ({ page }) => {
    const marker = `E2E ${Date.now()}`
    await page.setExtraHTTPHeaders({ 'x-forwarded-for': `10.9.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}` })
    await page.goto('/?utm_source=e2e#demo')
    await page.locator('#demo-naam').fill(marker)
    await page.locator('#demo-gsm').fill('0470 12 34 56')
    await page.locator('#demo-email').fill('test@example.invalid')
    await page.locator('label', { hasText: '2 tot 5' }).click()
    await page.getByLabel('Hoe hoorde je van ons?').selectOption({ label: 'Telefoontje van Ambacto' })
    await page.locator('#demo-ok').check()
    const [res] = await Promise.all([
      page.waitForResponse((r) => r.url().endsWith('/api/demo')),
      page.getByRole('button', { name: 'Vraag een demo aan' }).last().click(),
    ])
    expect(res.status()).toBe(200)
    expect(res.request().postDataJSON().bron).toBe('telefoontje')
    await expect(page.getByRole('status')).toContainText('Bedankt, we bellen je binnen 2 werkdagen.')

    const sent = (await (await page.request.get(`${STUB}/__sent`)).json()) as { to: string | string[]; text: string; subject: string }[]
    const mail = sent.find((m) => m.text?.includes(marker))
    expect(mail, 'the stub received the mail').toBeTruthy()
    expect(mail?.subject).toContain('2-5 op de werf')
    expect(String(mail?.to)).toContain('example.invalid')
    expect(mail?.text).toContain('Gehoord:  Telefoontje van Ambacto')
  })

  test('the channel question is optional and shows at phone and desktop width', async ({ page }) => {
    for (const width of [375, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/#demo')
      const select = page.getByLabel('Hoe hoorde je van ons?')
      await select.scrollIntoViewIfNeeded()
      await expect(select).toBeVisible()
      await expect(select).toHaveValue('')
      await expect(select.locator('option')).toHaveText([
        'Kies (niet verplicht)', 'YouTube', 'TikTok', 'Instagram', 'LinkedIn', 'Google', 'Via iemand die ik ken', 'Telefoontje van Ambacto', 'Anders',
      ])
      expect((await select.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44)
    }
  })

  test('a posted bio link (#beta) lands on the form and the mail names its source', async ({ page }) => {
    const marker = `E2E bio ${Date.now()}`
    await page.setExtraHTTPHeaders({ 'x-forwarded-for': `10.8.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}` })
    await page.goto('/?utm_source=instagram&utm_medium=social&utm_campaign=bio&utm_content=bio#beta')
    await expect(page.locator('#demo-naam')).toBeInViewport()
    await page.locator('#demo-naam').fill(marker)
    await page.locator('#demo-gsm').fill('0470 12 34 56')
    await page.locator('#demo-email').fill('test@example.invalid')
    await page.locator('label', { hasText: '2 tot 5' }).click()
    await page.locator('#demo-ok').check()
    const [res] = await Promise.all([
      page.waitForResponse((r) => r.url().endsWith('/api/demo')),
      page.getByRole('button', { name: 'Vraag een demo aan' }).last().click(),
    ])
    expect(res.status()).toBe(200)

    const sent = (await (await page.request.get(`${STUB}/__sent`)).json()) as { text: string }[]
    const mail = sent.find((m) => m.text?.includes(marker))
    expect(mail?.text).toContain('instagram')
    expect(mail?.text).toMatch(/Bron:.*instagram.*social.*bio/)
  })
})

/** Fills the demo form with a made-up person; the marker is the name, so the stub can find or fail this one mail. */
async function fillDemo(page: Page, naam: string) {
  await page.setExtraHTTPHeaders({ 'x-forwarded-for': `10.7.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}` })
  await page.goto('/#demo')
  await page.locator('#demo-naam').fill(naam)
  await page.locator('#demo-bedrijf').fill('Testbedrijf Voorbeeld')
  await page.locator('#demo-gsm').fill('0470 12 34 56')
  await page.locator('#demo-email').fill('test@example.invalid')
  await page.locator('label', { hasText: '2 tot 5' }).click()
  await page.locator('#demo-ok').check()
}

async function sendDemo(page: Page) {
  const [res] = await Promise.all([
    page.waitForResponse((r) => r.url().endsWith('/api/demo')),
    page.locator('#demo button[type=submit]').click(),
  ])
  return res
}

async function mailsWith(page: Page, marker: string) {
  const sent = (await (await page.request.get(`${STUB}/__sent`)).json()) as { text: string; subject: string }[]
  return sent.filter((m) => m.text?.includes(marker))
}

for (const width of [375, 1440]) {
  test.describe(`demo request is never lost in silence, ${width} px`, () => {
    test.use({ viewport: { width, height: width < 768 ? 812 : 900 } })

    test('the mail service fails once: the visitor sees the thanks and one mail arrives', async ({ page }) => {
      const marker = `STUB-FAIL-ONCE ${width} ${Date.now()}`
      await fillDemo(page, marker)
      expect((await sendDemo(page)).status()).toBe(200)
      await expect(page.getByRole('status')).toContainText('we bellen je binnen 2 werkdagen')
      const mails = await mailsWith(page, marker)
      expect(mails).toHaveLength(1)
      // What a locked phone can show names nobody.
      expect(`${mails[0].subject}${mails[0].text.slice(0, 200)}`).not.toMatch(/STUB-FAIL|Testbedrijf|0470|example/)
    })

    test('the mail service stays down: no thanks, the fields stay filled, the mail link carries them', async ({ page }) => {
      const marker = `STUB-FAIL-ALWAYS ${width} ${Date.now()}`
      await fillDemo(page, marker)
      expect((await sendDemo(page)).status()).toBe(502)
      const alert = page.locator('#demo [role=alert]')
      await expect(alert).toContainText('Je aanvraag is niet verstuurd. Wat je invulde, staat er nog.')
      await expect(page.locator('#demo-naam')).toHaveValue(marker)
      await expect(page.locator('#demo-gsm')).toHaveValue('0470 12 34 56')
      const href = (await alert.getByRole('link').getAttribute('href')) ?? ''
      expect(href).toMatch(/^mailto:info@ambacto\.be\?subject=Demo-aanvraag&body=/)
      expect(decodeURIComponent(href)).toContain(`Naam: ${marker}`)
      expect(await overflow(page)).toBeLessThanOrEqual(0)
      expect(await mailsWith(page, marker)).toHaveLength(0)
      if (process.env.SHOTS) await page.locator('.amb-demo-panel').screenshot({ path: `${process.env.SHOTS}/niet-verstuurd-${width}.png` })
    })

    test('the same request twice gives one mail', async ({ page }) => {
      const marker = `E2E dubbel ${width} ${Date.now()}`
      await fillDemo(page, marker)
      const first = await sendDemo(page)
      expect(first.status()).toBe(200)
      await expect(page.getByRole('status')).toBeVisible()
      if (process.env.SHOTS) await page.locator('.amb-demo-panel').screenshot({ path: `${process.env.SHOTS}/verstuurd-${width}.png` })
      const again = await page.request.post('/api/demo', { data: first.request().postDataJSON() })
      expect(again.status()).toBe(200)
      expect(await mailsWith(page, marker)).toHaveLength(1)
    })
  })
}
