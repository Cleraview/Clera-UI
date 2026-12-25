import { splitRelatedSentence } from '@/utils/stories/relatedSentence'

describe('splitRelatedSentence', () => {
  it('splits the sentence around the linked words', () => {
    expect(splitRelatedSentence('For a short hint, use a {tooltip}.')).toEqual({
      before: 'For a short hint, use a ',
      label: 'tooltip',
      after: '.',
    })
  })

  it('rejects text without exactly one link', () => {
    expect(splitRelatedSentence('Use a tooltip.')).toBeUndefined()
    expect(
      splitRelatedSentence('Use a {tooltip} or {popover}.')
    ).toBeUndefined()
    expect(splitRelatedSentence('Use a {}.')).toBeUndefined()
  })
})
