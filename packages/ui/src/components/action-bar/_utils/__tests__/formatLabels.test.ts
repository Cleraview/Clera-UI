import { formatCount, formatSelectAll } from '@/components/action-bar/_utils'

describe('formatCount', () => {
  it('shows how many are selected', () => {
    expect(formatCount(2)).toBe('2 selected')
    expect(formatCount(2, 24)).toBe('2 selected')
  })

  it('says when everything is selected', () => {
    expect(formatCount(24, 24)).toBe('All 24 selected')
  })
})

describe('formatSelectAll', () => {
  it('adds the total when there is one', () => {
    expect(formatSelectAll()).toBe('Select all')
    expect(formatSelectAll(24)).toBe('Select all 24')
  })
})
