import { categoryLabel } from '@/blocks/landing/_utils/categoryLabel'
import { categorySlug } from '@/blocks/landing/_utils/categorySlug'

describe('categoryLabel', () => {
  it('turns a slug into a sentence case label', () => {
    expect(categoryLabel('forms-and-inputs')).toBe('Forms and inputs')
    expect(categoryLabel('overlays')).toBe('Overlays')
  })
})

describe('categorySlug', () => {
  it('turns a folder name into a slug', () => {
    expect(categorySlug('Layout')).toBe('layout')
    expect(categorySlug('Type Scale')).toBe('type-scale')
    expect(categorySlug('MotionTokens')).toBe('motion-tokens')
  })
})
