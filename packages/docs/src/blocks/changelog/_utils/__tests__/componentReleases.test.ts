import type { ChangeEntry, Release } from '@/utils/changelog/changelogData'
import { changeCounts } from '../changeCounts'
import { olderShownFor, visibleCount } from '../componentReleases'
import { hasBreaking } from '../hasBreaking'
import { jumpOptions, UNRELEASED_OPTION } from '../jumpOptions'
import { majorGroups } from '../majorGroups'

const entry = (type: ChangeEntry['type']): ChangeEntry => ({
  id: type,
  type,
  packages: ['@clera/ui'],
  components: [],
  contributors: [],
  summary: [],
})

const release = (version: string, entries: ChangeEntry[] = []): Release => ({
  id: `@clera/ui@${version}`,
  package: '@clera/ui',
  version,
  entries,
})

const releases = [
  release('2.1.0'),
  release('2.0.0', [entry('breaking')]),
  release('1.4.0'),
  release('0.9.0'),
]

describe('majorGroups', () => {
  it('groups consecutive releases by major version', () => {
    expect(
      majorGroups(releases).map(group => [
        group.key,
        group.releases.map(item => item.version),
      ])
    ).toEqual([
      ['2.x', ['2.1.0', '2.0.0']],
      ['1.x', ['1.4.0']],
      ['0.x', ['0.9.0']],
    ])
  })
})

describe('hasBreaking', () => {
  it('flags releases with a breaking change', () => {
    expect(releases.map(hasBreaking)).toEqual([false, true, false, false])
  })
})

describe('changeCounts', () => {
  it('summarises entries by type', () => {
    expect(changeCounts([entry('fix'), entry('fix'), entry('feature')])).toBe(
      '1 feature, 2 fixes'
    )
  })
})

describe('visible releases', () => {
  it('caps the list at the recent releases plus the older ones shown', () => {
    expect(visibleCount(40, 10)).toBe(15)
    expect(visibleCount(8, 10)).toBe(8)
  })

  it('shows enough older releases to reach a target', () => {
    expect(olderShownFor(3, 10)).toBe(10)
    expect(olderShownFor(14, 10)).toBe(10)
    expect(olderShownFor(15, 10)).toBe(20)
    expect(olderShownFor(31, 10)).toBe(30)
  })
})

describe('jumpOptions', () => {
  it('lists unreleased first, then versions grouped by major', () => {
    expect(jumpOptions(releases.slice(0, 2), 2)).toEqual([
      { value: UNRELEASED_OPTION, label: 'Unreleased' },
      { value: '@clera/ui@2.1.0', label: '2.1.0', group: '2.x' },
      { value: '@clera/ui@2.0.0', label: '2.0.0 (breaking)', group: '2.x' },
    ])
  })
})
