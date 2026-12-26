import { splitIssueRefs } from '@/blocks/changelog/_utils/issueRefs'

describe('splitIssueRefs', () => {
  it('splits issue numbers out of text', () => {
    expect(splitIssueRefs('Fixes #12 and #3.')).toEqual([
      'Fixes ',
      { issue: 12 },
      ' and ',
      { issue: 3 },
      '.',
    ])
  })

  it('ignores hashes inside words, urls and entities', () => {
    expect(splitIssueRefs('color a#1 path/#2 &#39;')).toEqual([
      'color a#1 path/#2 &#39;',
    ])
  })
})
