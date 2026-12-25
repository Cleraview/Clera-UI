import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DocTab, DocTabs } from '@/blocks/DocTabs'
import { DocPageProvider } from '@/contexts/doc-page/DocPageContext'

jest.mock('@/blocks/changelog/_hooks/useComponentChangelog', () => ({
  useComponentChangelog: () => ({ changelog: null }),
}))

jest.mock('@/blocks/landing/_hooks/useDocsIndex', () => ({
  useDocsIndex: () => ({
    index: jest.requireActual('@/utils/stories/__fixtures__/storyIndex')
      .FIXTURE_INDEX,
    failed: false,
  }),
}))

const TABS = ['Examples', 'Code', 'Usage', 'Playground']

const renderPage = () =>
  render(
    <DocPageProvider
      title="Components/Popover"
      related={[
        {
          title: 'Components/Tooltip',
          text: 'For a short text hint, use a {tooltip}.',
        },
      ]}
    >
      <DocTabs>
        <h1>Popover</h1>
        {TABS.map(label => (
          <DocTab key={label} id={label.toLowerCase()} label={label}>
            <h2>{label} content</h2>
          </DocTab>
        ))}
      </DocTabs>
    </DocPageProvider>
  )

const openTab = async (label: string) => {
  await userEvent.click(screen.getByRole('tab', { name: label }))
  return screen.getByRole('tabpanel', { name: label })
}

const sectionsIn = (panel: HTMLElement) => ({
  related: within(panel).queryByRole('region', { name: 'Related' }),
  nav: within(panel).queryByRole('navigation', { name: 'More pages' }),
})

beforeAll(() => {
  Element.prototype.scrollIntoView = jest.fn()
})

afterEach(() => {
  window.history.replaceState(null, '', '/')
})

describe('DocTabs page sections', () => {
  it('shows related pages only at the end of the Usage tab', async () => {
    renderPage()
    const { related, nav } = sectionsIn(await openTab('Usage'))
    expect(related).toBeInTheDocument()
    expect(nav).not.toBeInTheDocument()
  })

  it('shows previous and next only at the end of the Code tab', async () => {
    renderPage()
    const { related, nav } = sectionsIn(await openTab('Code'))
    expect(nav).toBeInTheDocument()
    expect(related).not.toBeInTheDocument()
  })

  it.each(['Examples', 'Playground'])(
    'leaves the %s tab without either section',
    async label => {
      renderPage()
      const { related, nav } = sectionsIn(await openTab(label))
      expect(related).not.toBeInTheDocument()
      expect(nav).not.toBeInTheDocument()
    }
  )
})
