import type { Changelog } from '@/utils/changelog/changelogData'
import {
  countChanges,
  filterChangelog,
  isFiltering,
} from '@/blocks/changelog/_utils/filterChangelog'

const text = (value: string) => [
  { type: 'paragraph', children: [{ type: 'text', value }] },
]

const changelog: Changelog = {
  upcoming: [
    {
      id: 'u1',
      type: 'feature',
      packages: ['@clera/ui'],
      summary: text('Add TagInput'),
    },
    {
      id: 'u2',
      type: 'fix',
      packages: ['@clera/charts'],
      summary: text('Wait for fonts'),
    },
  ],
  releases: [
    {
      id: '@clera/ui@0.1.0',
      package: '@clera/ui',
      version: '0.1.0',
      entries: [
        {
          id: 'r1',
          type: 'breaking',
          packages: ['@clera/ui'],
          summary: text('Rename onValueChange'),
        },
      ],
    },
  ],
}

describe('filterChangelog', () => {
  it('keeps everything without a filter', () => {
    expect(isFiltering({})).toBe(false)
    expect(countChanges(filterChangelog(changelog, {}))).toBe(3)
  })

  it('filters by package', () => {
    const result = filterChangelog(changelog, { pkg: '@clera/charts' })
    expect(result.upcoming.map(entry => entry.id)).toEqual(['u2'])
    expect(result.releases).toEqual([])
  })

  it('filters by type and drops empty releases', () => {
    const result = filterChangelog(changelog, { type: 'breaking' })
    expect(result.upcoming).toEqual([])
    expect(result.releases.map(release => release.id)).toEqual([
      '@clera/ui@0.1.0',
    ])
  })

  it('narrows to one release and hides upcoming for a version', () => {
    const result = filterChangelog(changelog, { version: '@clera/ui@0.1.0' })
    expect(isFiltering({ version: '@clera/ui@0.1.0' })).toBe(true)
    expect(result.upcoming).toEqual([])
    expect(result.releases.map(release => release.id)).toEqual([
      '@clera/ui@0.1.0',
    ])
    expect(filterChangelog(changelog, { version: 'missing' }).releases).toEqual(
      []
    )
  })

  it('searches summary text without case', () => {
    expect(isFiltering({ query: '  ' })).toBe(false)
    const result = filterChangelog(changelog, { query: 'taginput' })
    expect(countChanges(result)).toBe(1)
  })
})
