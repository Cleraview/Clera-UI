import { releaseAnchor } from '@/blocks/changelog/_utils/releaseAnchor'

describe('releaseAnchor', () => {
  it('turns a release id into a stable anchor', () => {
    expect(releaseAnchor('@clera/ui@0.1.0')).toBe('release-ui-0-1-0')
    expect(releaseAnchor('@clera/charts@1.0.0-beta.2')).toBe(
      'release-charts-1-0-0-beta-2'
    )
  })
})
