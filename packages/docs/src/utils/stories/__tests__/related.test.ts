import { readRelated } from '@/utils/stories/related'

describe('readRelated', () => {
  it('accepts titles and title with text objects', () => {
    expect(
      readRelated([
        'Components/Tooltip',
        { title: 'Components/Dialog', text: 'For full focus, use a {dialog}.' },
      ])
    ).toEqual([
      { title: 'Components/Tooltip' },
      { title: 'Components/Dialog', text: 'For full focus, use a {dialog}.' },
    ])
  })

  it('drops entries without a title and ignores non arrays', () => {
    expect(readRelated([{ text: 'orphan' }, 42, null])).toEqual([])
    expect(readRelated(undefined)).toEqual([])
    expect(readRelated('Components/Tooltip')).toEqual([])
  })
})
