import type { Release } from '@/utils/changelog/changelogData'
import {
  ALL_VERSIONS,
  versionOptions,
} from '@/blocks/changelog/_utils/versionOptions'

const release = (pkg: string, version: string): Release => ({
  id: `${pkg}@${version}`,
  package: pkg,
  version,
  entries: [],
})

describe('versionOptions', () => {
  it('lists every release grouped by package after an all option', () => {
    expect(
      versionOptions([
        release('@clera/ui', '0.2.0'),
        release('@clera/charts', '0.1.0'),
      ])
    ).toEqual([
      { value: ALL_VERSIONS, label: 'All versions' },
      { value: '@clera/ui@0.2.0', label: '0.2.0', group: 'UI' },
      { value: '@clera/charts@0.1.0', label: '0.1.0', group: 'Charts' },
    ])
  })
})
