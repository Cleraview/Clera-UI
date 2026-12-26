import { missingRelated, relatedPages } from '@/utils/stories/relatedPages'
import { FIXTURE_INDEX } from '@/utils/stories/__fixtures__/storyIndex'

const titlesOf = (pages: ReturnType<typeof relatedPages>) =>
  pages.map(page => page.entry.title)

describe('relatedPages', () => {
  it('keeps the listed order and sentences', () => {
    const pages = relatedPages(FIXTURE_INDEX, 'Components/Popover', [
      { title: 'Components/Tooltip', text: 'For a hint, use a {tooltip}.' },
      { title: 'Components/Dialog' },
    ])
    expect(titlesOf(pages)).toEqual(['Components/Tooltip', 'Components/Dialog'])
    expect(pages[0].text).toBe('For a hint, use a {tooltip}.')
  })

  it('falls back to pages in the same category', () => {
    expect(
      titlesOf(relatedPages(FIXTURE_INDEX, 'Components/Popover', []))
    ).toEqual(['Components/Dialog', 'Components/Tooltip'])
  })

  it('returns nothing without a list or a category', () => {
    expect(relatedPages(FIXTURE_INDEX, 'Charts/Bar', [])).toEqual([])
  })

  it('reports listed titles that do not exist', () => {
    expect(
      missingRelated(FIXTURE_INDEX, [
        { title: 'Components/Tooltip' },
        { title: 'Components/Gone' },
      ])
    ).toEqual([{ title: 'Components/Gone' }])
  })
})
