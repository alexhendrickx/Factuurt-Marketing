import { describe, expect, it } from 'vitest'
import { analyticsUrl } from '@/lib/analyticsUrl'

describe('analyticsUrl', () => {
  it('keeps the path and valid utm values', () => {
    expect(analyticsUrl('https://ambacto.be/?utm_source=instagram&utm_medium=social&utm_campaign=bio&utm_content=bio#beta')).toBe(
      'https://ambacto.be/?utm_source=instagram&utm_medium=social&utm_campaign=bio&utm_content=bio',
    )
  })

  it('drops every other query value, such as an e-mail or a click id', () => {
    expect(analyticsUrl('https://ambacto.be/privacy?email=jan%40example.be&fbclid=abc&utm_source=tiktok')).toBe(
      'https://ambacto.be/privacy?utm_source=tiktok',
    )
  })

  it('drops utm values that the site would not store either', () => {
    expect(analyticsUrl('https://ambacto.be/?utm_source=Jan%20Peeters&utm_term=x')).toBe('https://ambacto.be/')
  })
})
