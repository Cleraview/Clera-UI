import { addFieldLabel } from '../addFieldLabel'

describe('addFieldLabel', () => {
  it('names the parent the field goes into', () => {
    expect(addFieldLabel([])).toBe('Add field')
    expect(addFieldLabel([0])).toBe('Add field to item 1')
    expect(addFieldLabel(['merge_config', 'rule_1'])).toBe(
      'Add field to rule_1'
    )
  })
})
