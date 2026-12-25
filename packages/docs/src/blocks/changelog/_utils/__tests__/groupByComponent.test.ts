import type {
  ChangeEntry,
  ComponentPage,
} from '@/utils/changelog/changelogData'
import { groupByComponent } from '../groupByComponent'
import { sortByType } from '../sortByType'

const page = (id: string, label: string): ComponentPage => ({
  id,
  title: `Components/${label}`,
  label,
})

const pages = {
  table: page('table', 'Table'),
  combo: page('combo', 'Combo Box'),
  asyncCombo: page('asyncCombo', 'Async Combo Box'),
  button: page('button', 'Button'),
}

const entry = (
  id: string,
  type: ChangeEntry['type'],
  components: string[]
): ChangeEntry => ({
  id,
  type,
  packages: ['@clera/ui'],
  components,
  contributors: [],
  summary: [],
})

const ids = (entries: ChangeEntry[]) => entries.map(item => item.id)

describe('groupByComponent', () => {
  it('gives components with two or more changes their own group', () => {
    const { groups, rest } = groupByComponent(
      [
        entry('t1', 'fix', ['table']),
        entry('b1', 'fix', ['button']),
        entry('t2', 'feature', ['table']),
        entry('t3', 'fix', ['table']),
        entry('c1', 'fix', ['combo', 'asyncCombo']),
        entry('c2', 'feature', ['combo']),
        entry('x1', 'dependencies', []),
      ],
      pages
    )
    expect(groups.map(group => [group.label, ids(group.entries)])).toEqual([
      ['Table', ['t2', 't1', 't3']],
      ['Combo Box', ['c2', 'c1']],
    ])
    expect(ids(rest)).toEqual(['b1', 'x1'])
  })

  it('keeps an entry in one group only', () => {
    const { groups, rest } = groupByComponent(
      [
        entry('a', 'fix', ['combo', 'asyncCombo']),
        entry('b', 'fix', ['combo', 'asyncCombo']),
      ],
      pages
    )
    expect(groups).toHaveLength(1)
    expect(ids(groups[0].entries)).toEqual(['a', 'b'])
    expect(rest).toEqual([])
  })

  it('lists everything without headings when no component repeats', () => {
    const { groups, rest } = groupByComponent(
      [entry('a', 'fix', ['table']), entry('b', 'breaking', ['button'])],
      pages
    )
    expect(groups).toEqual([])
    expect(ids(rest)).toEqual(['b', 'a'])
  })
})

describe('sortByType', () => {
  it('orders breaking, features, fixes, then dependencies', () => {
    expect(
      ids(
        sortByType([
          entry('d', 'dependencies', []),
          entry('f', 'fix', []),
          entry('b', 'breaking', []),
          entry('n', 'feature', []),
        ])
      )
    ).toEqual(['b', 'n', 'f', 'd'])
  })
})
