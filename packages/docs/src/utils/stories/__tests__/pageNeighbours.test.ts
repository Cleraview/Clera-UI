import { pageNeighbours } from '@/utils/stories/pageNeighbours'
import { FIXTURE_INDEX } from '@/utils/stories/__fixtures__/storyIndex'

describe('pageNeighbours', () => {
  it('follows the index order across groups in the same section', () => {
    const { previous, next } = pageNeighbours(
      FIXTURE_INDEX,
      'Components/Popover'
    )
    expect(previous?.title).toBe('Components/Navigation/Tree Nav')
    expect(next?.title).toBe('Components/Progress/Progress Bar')
  })

  it('skips the section landing and overview pages', () => {
    expect(
      pageNeighbours(FIXTURE_INDEX, 'Components/Dialog').previous
    ).toBeUndefined()
    expect(pageNeighbours(FIXTURE_INDEX, 'Charts/Bar').previous).toBeUndefined()
  })

  it('stops at the end of a section', () => {
    expect(pageNeighbours(FIXTURE_INDEX, 'Components/Tooltip').next).toBe(
      undefined
    )
    expect(pageNeighbours(FIXTURE_INDEX, 'Charts/Line').next).toBeUndefined()
  })

  it('returns nothing for pages outside the index', () => {
    expect(pageNeighbours(FIXTURE_INDEX, 'Components/Missing')).toEqual({})
  })
})
