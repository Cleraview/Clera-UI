import { render, screen } from '@testing-library/react'
import { DocRelated } from '@/blocks/doc-footer/DocRelated'
import { DocPageProvider } from '@/contexts/doc-page/DocPageContext'

jest.mock('@/blocks/landing/_hooks/useDocsIndex', () => ({
  useDocsIndex: () => ({
    index: jest.requireActual('@/utils/stories/__fixtures__/storyIndex')
      .FIXTURE_INDEX,
    failed: false,
  }),
}))

const renderRelated = (title: string, related?: unknown) =>
  render(
    <DocPageProvider title={title} related={related}>
      <DocRelated />
    </DocPageProvider>
  )

describe('blocks/DocRelated', () => {
  it('writes related pages as sentences with the link inside', () => {
    renderRelated('Components/Popover', [
      {
        title: 'Components/Tooltip',
        text: 'For a short text hint, use a {tooltip}.',
      },
    ])
    const related = screen.getByRole('region', { name: 'Related' })
    expect(related).toHaveTextContent('For a short text hint, use a tooltip.')
    expect(screen.getByRole('link', { name: 'tooltip' })).toHaveAttribute(
      'href',
      './?path=/docs/components-tooltip--docs'
    )
  })

  it('falls back to the same category as a see also line', () => {
    renderRelated('Components/Popover')
    expect(screen.getByRole('region', { name: 'Related' })).toHaveTextContent(
      'See also Dialog, Tooltip.'
    )
  })

  it('keeps the report line when there is nothing related', () => {
    renderRelated('Charts/Bar')
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(
      screen.getByRole('link', {
        name: 'Report an issue on GitHub, opens in a new tab',
      })
    ).toBeInTheDocument()
  })

  it('opens a prefilled GitHub issue in a new tab', () => {
    renderRelated('Components/Popover')
    const report = screen.getByRole('link', {
      name: 'Report an issue on GitHub, opens in a new tab',
    })
    expect(report).toHaveAttribute('target', '_blank')
    expect(report.getAttribute('href')).toContain(
      '/issues/new?title=%5BPopover%5D%20'
    )
  })

  it.each([
    'Components',
    'Charts/Overview',
    'Hooks Index',
    'Foundations/Color',
  ])('renders nothing on %s', title => {
    const { container } = renderRelated(title)
    expect(container).toBeEmptyDOMElement()
  })
})
