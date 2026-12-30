import React from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Changelog } from '@/utils/changelog/changelogData'
import { DocTab, DocTabs, useDocTabActive } from '../DocTabs'
import { TableOfContents } from '../TableOfContents'

const mockPage: { id?: string; changelog: Changelog | null } = {
  changelog: null,
}

jest.mock('../changelog/_hooks/useComponentChangelog', () => ({
  useComponentChangelog: () => mockPage,
}))

jest.mock('@/blocks/landing/_hooks/useDocsIndex', () => ({
  useDocsIndex: () => ({ index: null, failed: true }),
}))

const bubbleChangelog: Changelog = {
  components: {
    'components-bubble--docs': {
      id: 'components-bubble--docs',
      title: 'Components/Bubble',
      label: 'Bubble',
    },
  },
  upcoming: [
    {
      id: 'upcoming-bubble',
      type: 'fix',
      packages: ['@clera/ui'],
      components: ['components-bubble--docs'],
      contributors: [{ handle: 'octocat' }],
      summary: [
        {
          type: 'paragraph',
          children: [{ type: 'text', value: 'Bubble keeps its tail aligned.' }],
        },
      ],
    },
  ],
  releases: [],
}

const renderTabs = () =>
  render(
    <DocTabs>
      <h1>Bubble</h1>
      <DocTab id="examples" label="Examples">
        <h2 id="default">Default</h2>
        <a href="#bubblegroup">See BubbleGroup</a>
        <TableOfContents items={[{ id: 'default', label: 'Default' }]} />
      </DocTab>
      <DocTab id="code" label="Code">
        <h2 id="bubblegroup">BubbleGroup</h2>
        <TableOfContents
          items={[{ id: 'bubblegroup', label: 'BubbleGroup' }]}
        />
      </DocTab>
      <DocTab id="usage" label="Usage">
        <h2 id="when-to-use">When to use</h2>
      </DocTab>
    </DocTabs>
  )

beforeAll(() => {
  Element.prototype.scrollIntoView = jest.fn()
})

afterEach(() => {
  window.history.replaceState(null, '', '/')
  mockPage.id = undefined
  mockPage.changelog = null
})

describe('DocTabs changelog', () => {
  it('adds a Changelog tab and a summary line on component pages', async () => {
    mockPage.id = 'components-bubble--docs'
    mockPage.changelog = bubbleChangelog
    renderTabs()
    expect(screen.getByRole('tab', { name: 'Changelog' })).toBeInTheDocument()
    await userEvent.click(
      screen.getByRole('button', { name: /1 unreleased change/ })
    )
    expect(screen.getByRole('tab', { name: 'Changelog' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(
      screen.getByText('Bubble keeps its tail aligned.')
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', {
        name: '@octocat on GitHub, opens in a new tab',
      })
    ).toHaveAttribute('href', 'https://github.com/octocat')
    expect(
      screen.getByRole('link', { name: /View all changes in the changelog/ })
    ).toHaveAttribute(
      'href',
      './?path=/docs/changelog--docs&component=components-bubble--docs'
    )
  })

  it('leaves pages outside the changelog untouched', () => {
    mockPage.changelog = bubbleChangelog
    renderTabs()
    expect(screen.queryByRole('tab', { name: 'Changelog' })).toBeNull()
  })
})

describe('DocTabs', () => {
  it('renders the header above the tabs and shows the first tab', () => {
    renderTabs()
    expect(screen.getByRole('heading', { name: 'Bubble' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Examples' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Default')
  })

  it('leaves out the tab bar when there is only one tab', () => {
    render(
      <DocTabs>
        <h1>Design Tokens</h1>
        <DocTab id="overview" label="Overview">
          <h2 id="what">What</h2>
        </DocTab>
      </DocTabs>
    )
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument()
    expect(screen.queryByRole('tabpanel')).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'What' })).toBeVisible()
  })

  it('switches tabs on click and writes the tab to the hash', async () => {
    renderTabs()
    await userEvent.click(screen.getByRole('tab', { name: 'Usage' }))
    expect(screen.getByRole('tabpanel')).toHaveTextContent('When to use')
    expect(window.location.hash).toBe('#usage')
  })

  it('moves with the arrow keys, Home and End', () => {
    renderTabs()
    const examples = screen.getByRole('tab', { name: 'Examples' })
    fireEvent.keyDown(examples, { key: 'ArrowLeft' })
    expect(screen.getByRole('tab', { name: 'Usage' })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('tab', { name: 'Usage' }), {
      key: 'Home',
    })
    expect(examples).toHaveFocus()
    fireEvent.keyDown(examples, { key: 'End' })
    expect(screen.getByRole('tab', { name: 'Usage' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
  })

  it('opens the tab named in the hash on load', () => {
    window.history.replaceState(null, '', '#code')
    renderTabs()
    expect(screen.getByRole('tab', { name: 'Code' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
  })

  it('opens the tab that owns a heading in the hash', () => {
    window.history.replaceState(null, '', '#bubblegroup')
    renderTabs()
    expect(screen.getByRole('tabpanel')).toHaveTextContent('BubbleGroup')
  })

  it('follows a hash change to another tab', () => {
    renderTabs()
    act(() => {
      window.history.replaceState(null, '', '#usage')
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })
    expect(screen.getByRole('tab', { name: 'Usage' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
  })

  it('switches tabs when a link points to a heading in another tab', async () => {
    renderTabs()
    await userEvent.click(screen.getByRole('link', { name: 'See BubbleGroup' }))
    expect(screen.getByRole('tab', { name: 'Code' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(window.location.hash).toBe('#bubblegroup')
  })

  it('leaves the hash alone when syncHash is off', async () => {
    render(
      <DocTabs syncHash={false}>
        <DocTab id="a" label="A">
          a
        </DocTab>
        <DocTab id="b" label="B">
          b
        </DocTab>
      </DocTabs>
    )
    await userEvent.click(screen.getByRole('tab', { name: 'B' }))
    expect(window.location.hash).toBe('')
  })

  it('keeps a visited panel mounted and hidden after switching away', async () => {
    const unmount = jest.fn()
    const Probe = () => {
      React.useEffect(() => unmount, [])
      return <p>Probe</p>
    }
    render(
      <DocTabs>
        <DocTab id="examples" label="Examples">
          <Probe />
        </DocTab>
        <DocTab id="usage" label="Usage">
          <p>Usage body</p>
        </DocTab>
      </DocTabs>
    )
    await userEvent.click(screen.getByRole('tab', { name: 'Usage' }))
    expect(unmount).not.toHaveBeenCalled()
    expect(
      screen.getByText('Probe').closest('[role="tabpanel"]')
    ).toHaveAttribute('hidden')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Usage body')
  })

  it('does not mount a tab until it is opened', () => {
    renderTabs()
    expect(screen.queryByText('When to use')).not.toBeInTheDocument()
  })

  it('tells each panel whether it is the active one', async () => {
    const Status = ({ name }: { name: string }) => (
      <p>{`${name} ${useDocTabActive() ? 'active' : 'idle'}`}</p>
    )
    render(
      <DocTabs>
        <DocTab id="a" label="A">
          <Status name="a" />
        </DocTab>
        <DocTab id="b" label="B">
          <Status name="b" />
        </DocTab>
      </DocTabs>
    )
    await userEvent.click(screen.getByRole('tab', { name: 'B' }))
    expect(screen.getByText('a idle')).toBeInTheDocument()
    expect(screen.getByText('b active')).toBeInTheDocument()
  })

  describe('desktop only tabs', () => {
    const original = window.matchMedia
    const mockMatchMedia = (matches: boolean) => {
      window.matchMedia = jest.fn().mockReturnValue({
        matches,
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
      })
    }

    afterEach(() => {
      window.matchMedia = original
    })

    const renderDesktopTabs = () =>
      render(
        <DocTabs>
          <DocTab id="examples" label="Examples">
            <p>Examples body</p>
          </DocTab>
          <DocTab id="playground" label="Playground" desktopOnly>
            <p>Playground body</p>
          </DocTab>
        </DocTabs>
      )

    it('shows the tab on wide screens', () => {
      mockMatchMedia(true)
      renderDesktopTabs()
      expect(
        screen.getByRole('tab', { name: 'Playground' })
      ).toBeInTheDocument()
    })

    it('hides the tab and ignores its hash on narrow screens', () => {
      mockMatchMedia(false)
      window.history.replaceState(null, '', '/#playground')
      renderDesktopTabs()
      expect(
        screen.queryByRole('tab', { name: 'Playground' })
      ).not.toBeInTheDocument()
      expect(screen.getByRole('tab', { name: 'Examples' })).toHaveAttribute(
        'aria-selected',
        'true'
      )
      expect(screen.queryByText('Playground body')).not.toBeInTheDocument()
    })
  })
})
