import {
  commitUrl,
  compareUrl,
  issueUrl,
  pullUrl,
  releaseUrl,
} from '@/blocks/changelog/_utils/githubUrls'

const REPO = 'https://github.com/acme/kit'

describe('githubUrls', () => {
  it('builds commit, pull request and issue links', () => {
    expect(commitUrl('abc123', REPO)).toBe(`${REPO}/commit/abc123`)
    expect(pullUrl(12, REPO)).toBe(`${REPO}/pull/12`)
    expect(issueUrl(4, REPO)).toBe(`${REPO}/issues/4`)
  })

  it('encodes scoped package tags', () => {
    expect(compareUrl('@clera/ui', '0.1.0', '0.2.0', REPO)).toBe(
      `${REPO}/compare/%40clera%2Fui%400.1.0...%40clera%2Fui%400.2.0`
    )
    expect(releaseUrl('@clera/ui', '0.2.0', REPO)).toBe(
      `${REPO}/releases/tag/%40clera%2Fui%400.2.0`
    )
  })

  it('defaults to the configured repository', () => {
    expect(pullUrl(1)).toMatch(/^https:\/\/github\.com\/.+\/pull\/1$/)
  })
})
