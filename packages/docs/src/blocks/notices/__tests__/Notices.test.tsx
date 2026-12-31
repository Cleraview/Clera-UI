import React from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { DocTab, DocTabs } from '../../DocTabs'
import { DISMISSED_NOTICES_KEY } from '@/utils/notices/notices'
import { NoticesProvider } from '@/contexts/notices/NoticesContext'
import { NoticeHeading, NoticeTitle } from '../NoticeHeading'
import { NoticeSlot } from '../NoticeSlot'

const emit = jest.fn()

jest.mock('@/blocks/changelog/_hooks/useComponentChangelog', () => ({
  useComponentChangelog: () => ({ changelog: null }),
}))

jest.mock('@storybook/addon-docs/blocks', () => {
  return {
    HeadersMdx: {
      h1: (props: React.ComponentProps<'h1'>) => <h1 {...props} />,
      h2: (props: React.ComponentProps<'h2'>) => <h2 {...props} />,
    },
  }
})

beforeAll(() => {
  Element.prototype.scrollIntoView = jest.fn()
})

beforeEach(() => {
  emit.mockClear()
  window.localStorage.clear()
  window.history.replaceState(null, '', '/')
})

const renderPage = (
  notices: React.ComponentProps<typeof NoticesProvider>['notices'],
  tags: string[] = []
) =>
  render(
    <NoticesProvider notices={notices} tags={tags} navigate={emit}>
      <NoticeSlot placement="page" />
      <DocTabs>
        <NoticeTitle>Drawer</NoticeTitle>
        <p>Subtitle</p>
        <DocTab id="examples" label="Examples">
          <NoticeHeading id="basic">Basic</NoticeHeading>
        </DocTab>
        <DocTab id="usage" label="Usage">
          <p>Usage body</p>
        </DocTab>
      </DocTabs>
    </NoticesProvider>
  )

const slot = (name: string) =>
  document.querySelector<HTMLElement>(`[data-notice-slot="${name}"]`)

describe('notices', () => {
  it('fits a notice to its text unless it sits under the subtitle or is a banner', () => {
    renderPage([
      { id: 'tab', placement: { tab: 'examples' }, message: 'Tab note' },
      { id: 'subtitle', message: 'Subtitle note' },
      { id: 'page', placement: 'page', message: 'Page note' },
    ])
    const root = (id: string) =>
      document.querySelector(`[data-notice="${id}"]`)?.firstElementChild
    expect(root('tab')).toHaveClass('w-fit')
    expect(root('subtitle')).toHaveClass('w-full')
    expect(root('page')).toHaveClass('w-full')
  })

  it('sizes the subtitle notice to the title and subtitle', () => {
    renderPage([{ message: 'Subtitle note' }])
    const intro = document.querySelector('[data-doc-intro]')
    expect(intro).toContainElement(slot('subtitle'))
    expect(intro).toHaveTextContent('Subtitle')
    expect(slot('subtitle')).toHaveClass('w-0', 'min-w-full')
  })

  it.each([
    ['info', 'bg-ds-info'],
    ['warning', 'bg-ds-warning'],
  ] as const)('tints a subtle %s notice', (tone, surface) => {
    renderPage([
      {
        id: 'tinted',
        placement: 'subtitle',
        variant: 'subtle',
        tone,
        message: 'Tinted note',
      },
    ])
    expect(
      document.querySelector('[data-notice="tinted"]')?.firstElementChild
    ).toHaveClass(surface)
  })

  it('renders each placement in its slot', () => {
    renderPage([
      { placement: 'page', message: 'Page note' },
      'Subtitle note',
      { placement: { tab: 'examples' }, message: 'Tab note' },
      { placement: { section: 'basic' }, message: 'Section note' },
    ])
    expect(within(slot('page')!).getByText('Page note')).toBeInTheDocument()
    expect(
      within(slot('subtitle')!).getByText('Subtitle note')
    ).toBeInTheDocument()
    expect(
      within(slot('tab:examples')!).getByText('Tab note')
    ).toBeInTheDocument()
    expect(
      within(slot('section:basic')!).getByText('Section note')
    ).toBeInTheDocument()
  })

  it('shows the status badge and its default notice', () => {
    renderPage([], ['status:beta'])
    expect(
      within(screen.getByRole('heading', { level: 1 })).getByText('Beta')
    ).toBeInTheDocument()
    expect(within(slot('subtitle')!).getByText(/in beta/)).toBeInTheDocument()
  })

  it('renders inline code, links and actions', () => {
    renderPage([
      {
        message: 'Use `Sheet` or [the guide](https://example.com)',
        link: { label: 'Why?', href: '#basic' },
        actions: [{ label: 'Open Sheet', to: 'components-sheet--docs' }],
      },
    ])
    const subtitle = slot('subtitle')!
    expect(within(subtitle).getByText('Sheet').tagName).toBe('CODE')
    expect(
      within(subtitle).getByRole('link', { name: 'the guide' })
    ).toHaveAttribute('target', '_blank')
    expect(
      within(subtitle).getByRole('link', { name: 'Why?' })
    ).toHaveAttribute('href', '#basic')
    fireEvent.click(within(subtitle).getByRole('link', { name: 'Open Sheet' }))
    expect(emit).toHaveBeenCalledWith('components-sheet--docs')
  })

  it('remembers a dismissed notice', () => {
    const notices = [{ id: 'bye', message: 'Dismiss me', closable: true }]
    const { unmount } = renderPage(notices)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(
      JSON.parse(window.localStorage.getItem(DISMISSED_NOTICES_KEY)!)
    ).toEqual(['bye'])
    unmount()
    renderPage(notices)
    expect(screen.queryByText('Dismiss me')).not.toBeInTheDocument()
  })

  it('renders custom content from render', () => {
    renderPage([{ render: () => <strong>Custom block</strong> }])
    expect(
      within(slot('subtitle')!).getByText('Custom block')
    ).toBeInTheDocument()
  })

  it('renders nothing when a slot has no notices', () => {
    renderPage([])
    expect(slot('page')).toBeNull()
    expect(slot('subtitle')).toBeNull()
  })
})
