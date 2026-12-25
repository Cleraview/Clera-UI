import React from 'react'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { Playground } from '../Playground'
import { STORY_EVENTS } from '@/blocks/playground/_hooks/usePlaygroundStory'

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

  it('centers centered stories and lets other layouts fill the width', () => {
    const { unmount } = render(<Playground of={of} />)
    const centered = screen.getByTestId('story').parentElement as HTMLElement
    expect(centered.className).toContain('items-center')
    unmount()

    const parameters = mockStory.parameters as Record<string, unknown>
    parameters.layout = 'fullscreen'
    render(<Playground of={of} />)
    const filled = screen.getByTestId('story').parentElement as HTMLElement
    expect(filled.className).toContain('[&_.sb-story>div]:w-full')
    expect(filled.className).not.toContain('items-center')
    delete parameters.layout
  })

  it('switches the viewport width', async () => {
    render(<Playground of={of} />)
    const frame = screen.getByTestId('playground-frame')
    expect(frame).toHaveStyle({ width: '100%' })
    fireEvent.click(screen.getByRole('button', { name: 'Mobile 375px' }))
    expect(frame).toHaveStyle({ width: '375px' })
    expect(screen.getByText('375px')).toBeInTheDocument()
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
      await within(toolbar).findByLabelText('1 violation')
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

  it('marks active tools with the shared active style', async () => {
    render(<Playground of={of} />)
    expect(screen.getByRole('button', { name: 'Fill' })).toHaveClass(
      'text-ds-accent-violet!'
    )
    const toolbar = screen.getByRole('toolbar', { name: 'Playground tools' })
    expect(within(toolbar).getByRole('button', { name: /Props/ })).toHaveClass(
      'bg-ds-selected!',
      'text-ds-accent-violet!'
    )
  })
})
