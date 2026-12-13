import { describe, expect, it } from 'vitest'
import { site } from '../site'

describe('site content', () => {
  describe('brand', () => {
    it('brand.name is non-empty', () => {
      expect(site.brand.name).toBeTruthy()
      expect(typeof site.brand.name).toBe('string')
    })
  })

})
