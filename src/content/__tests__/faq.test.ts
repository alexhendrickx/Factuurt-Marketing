import { describe, expect, it } from 'vitest'
import { faq } from '@/content/faq'

describe('faq content', () => {
  it('has a non-empty heading', () => {
    expect(faq.heading.trim().length).toBeGreaterThan(0)
  })

  it('has exactly 4 entries (D-021, mockup A)', () => {
    expect(faq.entries).toHaveLength(4)
  })

  it('each entry has non-empty question and answer', () => {
    faq.entries.forEach((entry) => {
      expect(entry.question.trim().length).toBeGreaterThan(0)
      expect(entry.answer.trim().length).toBeGreaterThan(0)
    })
  })

  it('all questions are unique (stable React key)', () => {
    const questions = faq.entries.map((e) => e.question)
    expect(new Set(questions).size).toBe(questions.length)
  })
  it('says plainly that Peppol is not there yet (C17 and C18 are ideas, D4 is open)', () => {
    const peppol = faq.entries.find((e) => /peppol/i.test(e.question))
    expect(peppol?.answer).toBe('Nog niet.')
  })
})
