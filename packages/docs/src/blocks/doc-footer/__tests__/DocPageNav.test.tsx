import { render, screen } from '@testing-library/react'
import { DocPageNav } from '@/blocks/doc-footer/DocPageNav'
import { DocPageProvider } from '@/contexts/doc-page/DocPageContext'

jest.mock('@/blocks/landing/_hooks/useDocsIndex', () => ({
  useDocsIndex: () => ({
    index: jest.requireActual('@/utils/stories/__fixtures__/storyIndex')
      .FIXTURE_INDEX,
    failed: false,
  }),
}))

const renderNav = (title: string) =>
  render(
    <DocPageProvider title={title}>
      <DocPageNav />
    </DocPageProvider>
  )

describe('blocks/DocPageNav', () => {
  it('links the previous and next pages in sidebar order', () => {
    renderNav('Components/Popover')
    const nav = screen.getByRole('navigation', { name: 'More pages' })
    const [previous, next] = Array.from(nav.querySelectorAll('a'))
    expect(previous).toHaveAttribute('rel', 'prev')
    expect(previous).toHaveAccessibleName('Previous Tree Nav')
    expect(next).toHaveAttribute('rel', 'next')
    expect(next).toHaveAccessibleName('Next Progress Bar')
  })

  it('puts a decorative or divider between the two links', () => {
    renderNav('Components/Popover')
    const nav = screen.getByRole('navigation', { name: 'More pages' })
    const divider = nav.querySelector('[data-or-divider]')
    expect(divider).toHaveTextContent('or')
    expect(divider).toHaveAttribute('aria-hidden', 'true')
  })

  it('shows only next at the start of a section', () => {
    renderNav('Charts/Bar')
    const nav = screen.getByRole('navigation', { name: 'More pages' })
    expect(nav.querySelectorAll('a')).toHaveLength(1)
    expect(nav.querySelector('a')).toHaveAttribute('rel', 'next')
    expect(nav.querySelector('[data-or-divider]')).toBeNull()
  })

  it.each(['Components', 'Charts/Overview', 'Foundations/Color'])(
    'renders nothing on %s',
    title => {
      const { container } = renderNav(title)
      expect(container).toBeEmptyDOMElement()
    }
  )
})
