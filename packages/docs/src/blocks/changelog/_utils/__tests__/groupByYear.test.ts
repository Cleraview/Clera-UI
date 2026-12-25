import type { Release } from '@/utils/changelog/changelogData'
import { groupByYear, UNDATED } from '@/blocks/changelog/_utils/groupByYear'

const release = (version: string, date?: string): Release => ({
  id: `@clera/ui@${version}`,
  package: '@clera/ui',
  version,
  date,
  entries: [],
})

describe('groupByYear', () => {
  it('groups releases by year in their given order', () => {
    const groups = groupByYear([
      release('0.3.0', '2027-02-01'),
      release('0.2.0', '2026-12-01'),
      release('0.1.0', '2026-05-01'),
      release('0.0.1'),
    ])
    expect(groups.map(group => group.year)).toEqual(['2027', '2026', UNDATED])
    expect(groups[1].releases.map(item => item.version)).toEqual([
      '0.2.0',
      '0.1.0',
    ])
  })
})
