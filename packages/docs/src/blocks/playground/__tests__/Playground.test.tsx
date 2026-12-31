import React from 'react'
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import { Playground } from '../Playground'
import {
  PLAYGROUND_FULLSCREEN_EVENT,
  STORY_EVENTS,
} from '@/blocks/playground/_hooks/usePlaygroundStory'

type Listener = (payload: unknown) => void

const listeners = new Map<string, Set<Listener>>()
const emit = jest.fn()
const mockChannel = {
  on: (event: string, listener: Listener) => {
    const set = listeners.get(event) ?? new Set()
    set.add(listener)
    listeners.set(event, set)
  },
  off: (event: string, listener: Listener) =>
    listeners.get(event)?.delete(listener),
  emit,
}
const fire = (event: string, payload: unknown) =>
  act(() => listeners.get(event)?.forEach(listener => listener(payload)))

const restoreRun = jest.fn(({ restore }) => restore('Show alert again'))

const mockStory = {
  id: 'components-alert--solid',
  title: 'Components/Alert',
  component: { displayName: 'Alert' },
  initialArgs: { title: 'Hello', closable: true, variant: 'primary' },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'success'],
      description: 'Visual style.',
      table: { defaultValue: { summary: 'primary' } },
    },
    title: {
      control: 'text',
      description: 'The title. Shown in bold.',
      table: { defaultValue: { summary: '' } },
    },
    closable: {
      control: 'boolean',
      description: 'Shows a close button.',
      table: { defaultValue: { summary: 'false' } },
    },
    onClose: { action: 'closed', description: 'Called on close.' },
  },
  parameters: {
    playground: {
      actions: {
        onClose: {
          run: restoreRun,
          code: { handler: '() => setOpen(false)' },
        },
      },
    },
  },
}

let mockTabActive = true
jest.mock('@/contexts/doc-tabs/DocTabActiveContext', () => ({
  useDocTabActive: () => mockTabActive,
}))

jest.mock('@storybook/addon-docs/blocks', () => {
  const ReactModule = jest.requireActual('react')
  return {
    Story: () => <div data-testid="story">story</div>,
    useOf: () => ({ type: 'story', story: mockStory }),
    DocsContext: ReactModule.createContext({
      get channel() {
        return mockChannel
      },
      getStoryContext: () => ({ args: mockStory.initialArgs }),
    }),
  }
})

const mockAxeRun = jest.fn()
jest.mock('axe-core', () => ({
  __esModule: true,
  default: { run: (...args: unknown[]) => mockAxeRun(...args) },
}))

const of = {} as React.ComponentProps<typeof Playground>['of']

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
})

afterAll(() => {
  delete (global as { ResizeObserver?: unknown }).ResizeObserver
})

beforeEach(() => {
  mockTabActive = true
  listeners.clear()
  emit.mockClear()
  restoreRun.mockClear()
  mockAxeRun.mockReset()
  mockAxeRun.mockResolvedValue({ violations: [], passes: [], incomplete: [] })
})

const openPanel = async (label: RegExp) =>
  fireEvent.click(
    within(screen.getByRole('toolbar', { name: 'Playground tools' })).getByRole(
      'button',
      { name: label }
    )
  )

describe('Playground', () => {
  it('opens the drawer while its tab is active and closes it when the tab is left', () => {
    const { rerender } = render(<Playground of={of} />)
    expect(screen.getByTestId('story')).toBeInTheDocument()
    expect(
      screen.getByRole('dialog', { name: 'Alert playground' })
    ).toBeInTheDocument()
    const props = within(
      screen.getByRole('toolbar', { name: 'Playground tools' })
    ).getByRole('button', { name: /Props/ })
    expect(props).toHaveAttribute('aria-pressed', 'true')
    mockTabActive = false
    rerender(<Playground of={of} />)
    expect(props).toHaveAttribute('aria-pressed', 'false')
  })

  it('reopens the drawer on the panel used last', async () => {
    const { rerender } = render(<Playground of={of} />)
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    mockTabActive = false
    rerender(<Playground of={of} />)
    mockTabActive = true
    rerender(<Playground of={of} />)
    expect(screen.getByRole('tab', { name: 'Code' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
  })

  it('centers every story and only shrinks full width blocks in centered stories', () => {
    const { unmount } = render(<Playground of={of} />)
    const centered = screen.getByTestId('story').parentElement as HTMLElement
    expect(centered.className).toContain('items-center')
    expect(centered.className).toContain('w-fit')
    unmount()

    const parameters = mockStory.parameters as Record<string, unknown>
    parameters.layout = 'fullscreen'
    render(<Playground of={of} />)
    const filled = screen.getByTestId('story').parentElement as HTMLElement
    expect(filled.className).toContain('[&_.sb-story>div]:items-center')
    expect(filled.className).not.toContain('w-fit')
    delete parameters.layout
  })

  it('opens device mode with a responsive viewport', () => {
    render(<Playground of={of} />)
    const frame = screen.getByTestId('playground-frame')
    expect(frame).toHaveStyle({ width: '100%' })
    fireEvent.click(screen.getByRole('button', { name: 'Device mode' }))
    expect(frame).toHaveStyle({ width: '400px', height: '640px' })
    expect(screen.getByRole('group', { name: 'Viewport size' })).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Device mode' }))
    expect(frame).toHaveStyle({ width: '100%' })
  })

  it('offers zoom to fit only while a viewport is sized', () => {
    render(<Playground of={of} />)
    expect(
      screen.queryByRole('button', { name: 'Zoom to fit' })
    ).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Device mode' }))
    expect(screen.getByRole('button', { name: 'Zoom to fit' })).toBeVisible()
  })

  it('zooms with a trackpad pinch on the stage', async () => {
    render(<Playground of={of} />)
    const stage = screen.getByTestId('playground-stage')
    const reset = screen.getByRole('button', { name: /zoom, reset/ })
    fireEvent.wheel(stage, { deltaY: 40 })
    expect(reset).toHaveTextContent('100%')
    fireEvent.wheel(stage, { deltaY: -40, ctrlKey: true })
    await waitFor(() => expect(reset).toHaveTextContent('149%'))
  })

  it('types a viewport size and rotates it', () => {
    render(<Playground of={of} />)
    fireEvent.click(screen.getByRole('button', { name: 'Device mode' }))
    const frame = screen.getByTestId('playground-frame')
    const width = screen.getByLabelText('Viewport width in pixels')
    fireEvent.change(width, { target: { value: '500' } })
    fireEvent.keyDown(width, { key: 'Enter' })
    expect(frame).toHaveStyle({ width: '500px', height: '640px' })
    fireEvent.change(width, { target: { value: '20' } })
    fireEvent.blur(width)
    expect(frame).toHaveStyle({ width: '240px' })
    fireEvent.click(screen.getByRole('button', { name: 'Rotate viewport' }))
    expect(frame).toHaveStyle({ width: '640px', height: '240px' })
  })

  it('resizes the viewport from the keyboard handles', () => {
    render(<Playground of={of} />)
    fireEvent.click(screen.getByRole('button', { name: 'Device mode' }))
    const frame = screen.getByTestId('playground-frame')
    const widthHandle = screen.getByRole('separator', {
      name: 'Resize viewport width',
    })
    fireEvent.keyDown(widthHandle, { key: 'ArrowRight' })
    expect(frame).toHaveStyle({ width: '410px' })
    fireEvent.keyDown(widthHandle, { key: 'ArrowLeft', shiftKey: true })
    expect(frame).toHaveStyle({ width: '360px' })
    const heightHandle = screen.getByRole('separator', {
      name: 'Resize viewport height',
    })
    fireEvent.keyDown(heightHandle, { key: 'ArrowDown' })
    expect(frame).toHaveStyle({ height: '650px' })
    expect(heightHandle).toHaveAttribute('aria-valuenow', '650')
  })

  it('zooms in, out and resets', () => {
    render(<Playground of={of} />)
    const reset = screen.getByRole('button', { name: /zoom, reset/ })
    fireEvent.click(screen.getByRole('button', { name: 'Zoom in' }))
    expect(reset).toHaveTextContent('125%')
    fireEvent.click(screen.getByRole('button', { name: 'Zoom out' }))
    fireEvent.click(screen.getByRole('button', { name: 'Zoom out' }))
    expect(reset).toHaveTextContent('75%')
    fireEvent.click(reset)
    expect(reset).toHaveTextContent('100%')
  })

  it('opens the props panel in a drawer without an overlay', async () => {
    render(<Playground of={of} />)
    const dialog = screen.getByRole('dialog', { name: 'Alert playground' })
    expect(dialog).toHaveAttribute('aria-modal', 'false')
    expect(screen.queryByTestId('drawer-overlay')).not.toBeInTheDocument()
    expect(within(dialog).getByText('3 props')).toBeInTheDocument()
  })

  it('sends prop changes to the story', async () => {
    render(<Playground of={of} />)
    const field = screen.getByLabelText('title')
    fireEvent.change(field, {
      target: { value: 'Saved' },
    })
    fireEvent.blur(field)
    expect(emit).toHaveBeenCalledWith(STORY_EVENTS.update, {
      storyId: 'components-alert--solid',
      updatedArgs: { title: 'Saved' },
    })
  })

  it('follows args updated by Storybook and resets them', async () => {
    render(<Playground of={of} />)
    fire(STORY_EVENTS.updated, {
      storyId: 'components-alert--solid',
      args: { ...mockStory.initialArgs, title: 'Changed' },
    })
    expect(screen.getByLabelText('title')).toHaveValue('Changed')
    fireEvent.click(screen.getByRole('button', { name: 'Reset title' }))
    expect(emit).toHaveBeenCalledWith(STORY_EVENTS.reset, {
      storyId: 'components-alert--solid',
      argNames: ['title'],
    })
  })

  it('logs actions once, runs the custom handler and restores', async () => {
    render(<Playground of={of} />)
    const now = jest.spyOn(Date, 'now').mockReturnValue(1000)
    fire(STORY_EVENTS.action, { id: 'a1', data: { name: 'onClose', args: [] } })
    fire(STORY_EVENTS.action, { id: 'a2', data: { name: 'closed' } })
    expect(restoreRun).toHaveBeenCalledTimes(1)
    now.mockRestore()

    await openPanel(/Actions/)
    const log = screen.getByRole('list', { name: 'Action log' })
    expect(within(log).getAllByRole('listitem')).toHaveLength(1)
    expect(within(log).getByText('onClose')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Show alert again' }))
    expect(
      screen.queryByRole('button', { name: 'Show alert again' })
    ).not.toBeInTheDocument()
  })

  it('passes a single unwrapped action argument as value and payload', async () => {
    render(<Playground of={of} />)
    fire(STORY_EVENTS.action, {
      id: 'a3',
      data: { name: 'onClose', args: true },
    })
    expect(restoreRun).toHaveBeenLastCalledWith(
      expect.objectContaining({ value: true, payload: [true] })
    )
    await openPanel(/Actions/)
    expect(screen.getByText('true')).toBeInTheDocument()
  })

  it('shows generated code with install steps', async () => {
    render(<Playground of={of} />)
    await openPanel(/Code/)
    const code = screen.getByTestId('playground-code')
    expect(within(code).getByText('Install the package')).toBeInTheDocument()
    expect(code).toHaveTextContent('export const AlertExample: FC = () =>')
    expect(code).toHaveTextContent('onClose={() => setOpen(false)}')
  })

  it('moves between drawer tabs with the arrow keys', async () => {
    render(<Playground of={of} />)
    const props = screen.getByRole('tab', { name: 'Props' })
    expect(props).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('tab', { name: 'Code' })).toHaveAttribute(
      'tabindex',
      '-1'
    )
    props.focus()
    fireEvent.keyDown(props, { key: 'ArrowRight' })
    const actions = screen.getByRole('tab', { name: /Actions/ })
    expect(actions).toHaveAttribute('aria-selected', 'true')
    expect(actions).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveAttribute(
      'aria-labelledby',
      actions.id
    )
    fireEvent.keyDown(actions, { key: 'End' })
    expect(screen.getByRole('tab', { name: 'Code' })).toHaveFocus()
  })

  it('checks the preview with axe and lists violations in the Accessibility tab', async () => {
    mockAxeRun.mockResolvedValue({
      violations: [
        {
          id: 'button-name',
          impact: 'critical',
          help: 'Buttons must have discernible text',
          helpUrl: 'https://example.com/button-name',
          nodes: [{ target: ['button'], html: '<button></button>' }],
        },
      ],
      passes: [],
      incomplete: [],
    })
    render(<Playground of={of} />)
    const toolbar = screen.getByRole('toolbar', { name: 'Playground tools' })
    expect(
      await within(toolbar).findByLabelText('1 violation', undefined, {
        timeout: 5000,
      })
    ).toBeInTheDocument()
    expect(mockAxeRun).toHaveBeenCalledWith(
      screen.getByTestId('playground-frame'),
      expect.anything()
    )
    await openPanel(/Accessibility/)
    expect(screen.getByRole('tab', { name: /Accessibility/ })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(
      screen.getByText('Buttons must have discernible text')
    ).toBeInTheDocument()
  })

  it('marks the active viewport and open panel as pressed', () => {
    render(<Playground of={of} />)
    expect(screen.getByRole('button', { name: 'Device mode' })).toHaveAttribute(
      'aria-pressed',
      'false'
    )
    const toolbar = screen.getByRole('toolbar', { name: 'Playground tools' })
    expect(
      within(toolbar).getByRole('button', { name: /Props/ })
    ).toHaveAttribute('aria-pressed', 'true')
  })

  it('applies the background, direction and outlines to the preview', () => {
    render(<Playground of={of} />)
    const frame = screen.getByTestId('playground-frame')
    fireEvent.click(screen.getByRole('button', { name: 'Right to left' }))
    expect(frame).toHaveAttribute('dir', 'rtl')
    fireEvent.click(screen.getByRole('button', { name: 'Outline elements' }))
    expect(screen.getByTestId('story').parentElement).toHaveClass(
      '**:outline-1'
    )
  })

  it('moves the preview toolbar between the bottom and the top', () => {
    render(<Playground of={of} />)
    const toolbar = screen.getByRole('toolbar', { name: 'Preview tools' })
    expect(toolbar).toHaveClass('bottom-space-md')
    fireEvent.click(screen.getByRole('button', { name: 'Move toolbar to top' }))
    expect(toolbar).toHaveClass('top-space-md', 'right-space-md')
    expect(
      screen.getByRole('button', { name: 'Move toolbar to bottom' })
    ).toBeInTheDocument()
  })

  it('opens fullscreen with the panel docked and exits back', async () => {
    render(<Playground of={of} />)
    fireEvent.click(screen.getByRole('button', { name: 'Enter fullscreen' }))
    const fullscreen = screen.getByRole('dialog', {
      name: 'Alert playground, fullscreen',
    })
    expect(within(fullscreen).getByTestId('story')).toBeInTheDocument()
    expect(screen.getAllByTestId('story')).toHaveLength(1)
    expect(
      within(fullscreen).getByRole('complementary', { name: 'Alert panels' })
    ).toBeInTheDocument()
    expect(
      screen.getByText('The preview is open in fullscreen.')
    ).toBeInTheDocument()
    fireEvent.click(
      within(fullscreen).getByRole('button', { name: 'Show panel' })
    )
    expect(
      within(fullscreen).queryByRole('complementary')
    ).not.toBeInTheDocument()
    fireEvent.click(
      within(fullscreen).getByRole('button', { name: 'Exit fullscreen' })
    )
    expect(
      screen.queryByRole('dialog', { name: 'Alert playground, fullscreen' })
    ).not.toBeInTheDocument()
    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: 'Enter fullscreen' })
      ).toHaveFocus()
    )
  })

  it('tells the window around the page when fullscreen starts and ends', () => {
    const { unmount } = render(<Playground of={of} />)
    expect(emit).not.toHaveBeenCalledWith(
      PLAYGROUND_FULLSCREEN_EVENT,
      expect.anything()
    )
    fireEvent.click(screen.getByRole('button', { name: 'Enter fullscreen' }))
    expect(emit).toHaveBeenLastCalledWith(PLAYGROUND_FULLSCREEN_EVENT, {
      isFullscreen: true,
    })
    fireEvent.click(screen.getByRole('button', { name: 'Exit fullscreen' }))
    expect(emit).toHaveBeenLastCalledWith(PLAYGROUND_FULLSCREEN_EVENT, {
      isFullscreen: false,
    })
    fireEvent.click(screen.getByRole('button', { name: 'Enter fullscreen' }))
    emit.mockClear()
    unmount()
    expect(emit).toHaveBeenCalledWith(PLAYGROUND_FULLSCREEN_EVENT, {
      isFullscreen: false,
    })
  })

  it('toggles fullscreen with F and the panel with backslash', () => {
    render(<Playground of={of} />)
    const zoomIn = screen.getByRole('button', { name: 'Zoom in' })
    fireEvent.keyDown(zoomIn, { key: 'f' })
    const fullscreen = screen.getByRole('dialog', {
      name: 'Alert playground, fullscreen',
    })
    const exit = within(fullscreen).getByRole('button', {
      name: 'Exit fullscreen',
    })
    fireEvent.keyDown(exit, { key: '\\' })
    expect(
      within(fullscreen).queryByRole('complementary')
    ).not.toBeInTheDocument()
    fireEvent.keyDown(exit, { key: 'f' })
    expect(
      screen.queryByRole('dialog', { name: 'Alert playground, fullscreen' })
    ).not.toBeInTheDocument()
  })

  it('measures through a capture layer so the story gets no hover or click', async () => {
    render(<Playground of={of} />)
    expect(screen.queryByTestId('inspect-capture')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Measure' }))
    const overlay = screen.getByTestId('inspect-overlay')
    expect(overlay).toHaveAttribute('aria-hidden', 'true')
    expect(overlay).toHaveClass('pointer-events-none')
    const capture = screen.getByTestId('inspect-capture')
    const story = screen.getByTestId('story')
    const onStoryClick = jest.fn()
    story.addEventListener('click', onStoryClick)
    jest.spyOn(story, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      right: 100,
      bottom: 40,
      width: 100,
      height: 40,
      toJSON: () => ({}),
    })
    fireEvent.pointerMove(capture, { clientX: 10, clientY: 10 })
    fireEvent.click(capture, { clientX: 10, clientY: 10 })
    expect(onStoryClick).not.toHaveBeenCalled()
    expect(await screen.findByTestId('inspect-selected')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Measure' }))
    expect(screen.queryByTestId('inspect-capture')).not.toBeInTheDocument()
    fireEvent.click(story)
    expect(onStoryClick).toHaveBeenCalledTimes(1)
  })

  it('blocks story hover while outlines are on', () => {
    render(<Playground of={of} />)
    fireEvent.click(screen.getByRole('button', { name: 'Outline elements' }))
    expect(screen.getByTestId('inspect-capture')).not.toHaveClass(
      'cursor-crosshair'
    )
  })

  it('shows rulers with R and measuring with M', () => {
    render(<Playground of={of} />)
    const zoomIn = screen.getByRole('button', { name: 'Zoom in' })
    fireEvent.keyDown(zoomIn, { key: 'r' })
    expect(
      screen.getByRole('button', { name: 'Rulers in pixels' })
    ).toHaveAttribute('aria-pressed', 'true')
    fireEvent.keyDown(zoomIn, { key: 'm' })
    expect(screen.getByRole('button', { name: 'Measure' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  })

  it('ignores shortcuts typed into a field', () => {
    render(<Playground of={of} />)
    fireEvent.keyDown(screen.getByLabelText('title'), { key: 'f' })
    expect(
      screen.queryByRole('dialog', { name: 'Alert playground, fullscreen' })
    ).not.toBeInTheDocument()
  })
})
