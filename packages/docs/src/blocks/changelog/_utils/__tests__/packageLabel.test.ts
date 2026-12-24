import { packageLabel } from '@/blocks/changelog/_utils/packageLabel'

describe('packageLabel', () => {
  it('drops the scope and formats the name', () => {
    expect(packageLabel('@clera/ui')).toBe('UI')
    expect(packageLabel('@clera/charts')).toBe('Charts')
    expect(packageLabel('tokens')).toBe('Tokens')
  })
})
