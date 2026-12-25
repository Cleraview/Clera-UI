import type { ChangeEntry, ChangeType } from '@/utils/changelog/changelogData'
import { groupByType } from '@/blocks/changelog/_utils/groupByType'

const entry = (id: string, type: ChangeType): ChangeEntry => ({
  id,
  type,
  packages: ['@clera/ui'],
  summary: [],
})

describe('groupByType', () => {
  it('orders groups breaking first and skips empty ones', () => {
    const groups = groupByType([
      entry('a', 'fix'),
      entry('b', 'breaking'),
      entry('c', 'fix'),
    ])
    expect(groups.map(group => group.info.type)).toEqual(['breaking', 'fix'])
    expect(groups[1].entries.map(item => item.id)).toEqual(['a', 'c'])
  })
})
