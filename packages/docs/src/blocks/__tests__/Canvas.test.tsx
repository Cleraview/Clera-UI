import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useEffect, useState } from 'react'
import { Canvas, COLLAPSE_TOLERANCE, COLLAPSED_HEIGHT } from '@/blocks/Canvas'
import {
  CanvasPreferencesProvider,
  useCanvasPreferences,
  type CanvasPreferences,
} from '@/contexts/canvas-preferences/CanvasPreferencesContext'
import type { CanvasOptionGroup } from '@/blocks/canvas/_utils/storyOptions'

jest.mock('@storybook/addon-docs/blocks', () => {
  const { createContext } = jest.requireActual('react')
  const channel = { on: jest.fn(), off: jest.fn(), emit: jest.fn() }
  return {
    DocsContext: createContext({ channel }),
    useOf: (of: unknown) => ({ story: of }),
    storyChannel: channel,
  }
})

const { storyChannel: mockChannel } = jest.requireMock(
  '@storybook/addon-docs/blocks'
) as { storyChannel: { emit: jest.Mock } }

interface StoryStub {
  id: string
  initialArgs: Record<string, unknown>
  parameters: Record<string, unknown>
}

const OPTION_GROUPS: CanvasOptionGroup[] = [
  {
    title: 'Content',
    items: [
      {
        key: 'longText',
        label: 'Long text',
        type: 'switch',
        default: false,
        args: isOn => (isOn ? { description: 'A long description' } : {}),
      },
    ],
  },
]

const basicStory: StoryStub = {
  id: 'components-demo--basic',
  initialArgs: {},
  parameters: {},
}
const otherStory: StoryStub = {
  id: 'components-demo--other',
  initialArgs: {},
  parameters: {},
}
const optionStory: StoryStub = {
  id: 'components-demo--options',
  initialArgs: {},
  parameters: { canvas: { options: OPTION_GROUPS } },
}

let mountCount = 0

const Story = ({ of }: { of: StoryStub }) => {
  const [mountId] = useState(() => {
    mountCount += 1
    return mountCount
  })
  return (
    <p>
      {of.id} mount {mountId}
    </p>
  )
}

const StoryCanvas = ({ of }: { of: StoryStub }) => (
  <Canvas>
    <Canvas.Story>
      <Story of={of} />
    </Canvas.Story>
  </Canvas>
)

const previewOf = (container: HTMLElement, index = 0) =>
  container.querySelectorAll('[data-canvas-preview]')[index] as HTMLElement

let contentHeight = 0
let resize: (() => void) | undefined

beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, 'scrollHeight', {
    configurable: true,
    get() {
      return contentHeight
    },
  })
  global.ResizeObserver = class {
    constructor(callback: () => void) {
      resize = callback
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
})

afterAll(() => {
  delete (HTMLElement.prototype as { scrollHeight?: number }).scrollHeight
  delete (global as { ResizeObserver?: unknown }).ResizeObserver
})

const renderCanvas = () =>
  render(
    <Canvas>
      <Canvas.Source>
        <pre>const answer = 42</pre>
      </Canvas.Source>
    </Canvas>
  )

const toggle = () => screen.queryByRole('button', { name: /show (more|less)/i })

describe('blocks/Canvas', () => {
  it('shows short code in full without a show more button', () => {
    contentHeight = 120
    renderCanvas()
    expect(toggle()).not.toBeInTheDocument()
    expect(screen.getByTestId('canvas-source').className).toContain('h-auto')
  })

  it('does not collapse code only a little taller than the limit', () => {
    contentHeight = COLLAPSED_HEIGHT + COLLAPSE_TOLERANCE
    renderCanvas()
    expect(toggle()).not.toBeInTheDocument()
    expect(screen.getByTestId('canvas-source').className).toContain('h-auto')
  })

  it('collapses long code and expands it with the button', () => {
    contentHeight = 600
    renderCanvas()
    expect(screen.getByTestId('canvas-source').className).toContain(
      'max-h-[230px]'
    )
    fireEvent.click(toggle() as HTMLElement)
    expect(toggle()).toHaveTextContent(/show less/i)
    expect(screen.getByTestId('canvas-source').className).toContain('h-auto')
    fireEvent.click(toggle() as HTMLElement)
    expect(toggle()).toHaveTextContent(/show more/i)
  })

  it('updates when the code changes size after the first render', () => {
    contentHeight = 120
    renderCanvas()
    expect(toggle()).not.toBeInTheDocument()
    contentHeight = 600
    act(() => resize?.())
    expect(toggle()).toHaveTextContent(/show more/i)
  })

  it('applies the canvas preferences to its story preview', () => {
    contentHeight = 120
    const Apply = ({ changes }: { changes: Partial<CanvasPreferences> }) => {
      const { update } = useCanvasPreferences(basicStory.id)
      useEffect(() => update(changes), [changes, update])
      return null
    }
    const changes: Partial<CanvasPreferences> = {
      theme: 'dark',
      background: 'grid',
      padding: 'none',
      direction: 'rtl',
      outlines: true,
    }
    const { container } = render(
      <CanvasPreferencesProvider>
        <Apply changes={changes} />
        <StoryCanvas of={basicStory} />
        <StoryCanvas of={otherStory} />
      </CanvasPreferencesProvider>
    )
    const preview = previewOf(container)
    expect(preview).toHaveAttribute('data-theme', 'dark')
    expect(preview).toHaveAttribute('dir', 'rtl')
    expect(preview).toHaveClass('p-0')
    expect(preview.style.backgroundSize).toBe(
      '32px 32px, 32px 32px, 8px 8px, 8px 8px'
    )
    expect(preview.firstElementChild?.className).toContain('**:outline-1')
    const other = previewOf(container, 1)
    expect(other).not.toHaveAttribute('data-theme')
    expect(other).toHaveAttribute('dir', 'ltr')
  })

  it('applies one canvas preferences to every canvas when applied to all', () => {
    contentHeight = 120
    const Share = () => {
      const { update, setAppliedToAll } = useCanvasPreferences(basicStory.id)
      useEffect(() => {
        update({ direction: 'rtl' })
        setAppliedToAll(true)
      }, [update, setAppliedToAll])
      return null
    }
    const { container } = render(
      <CanvasPreferencesProvider>
        <Share />
        <StoryCanvas of={basicStory} />
        <StoryCanvas of={otherStory} />
      </CanvasPreferencesProvider>
    )
    expect(previewOf(container, 1)).toHaveAttribute('dir', 'rtl')
  })

  it('keeps the page theme and a plain surface by default', () => {
    contentHeight = 120
    const { container } = render(<StoryCanvas of={basicStory} />)
    const preview = previewOf(container)
    expect(preview).not.toHaveAttribute('data-theme')
    expect(preview).toHaveAttribute('dir', 'ltr')
    expect(preview.style.backgroundSize).toBe('')
  })

  it('reloads only the story with the reload button', () => {
    contentHeight = 120
    render(<StoryCanvas of={basicStory} />)
    const before = screen.getByText(/components-demo--basic mount/).textContent
    fireEvent.click(screen.getByRole('button', { name: 'Reload example' }))
    const after = screen.getByText(/components-demo--basic mount/).textContent
    expect(after).not.toBe(before)
    expect(screen.getByRole('button', { name: 'Preferences' })).toBeVisible()
  })

  it('sends component options to the story as args', async () => {
    contentHeight = 120
    mockChannel.emit.mockClear()
    const user = userEvent.setup()
    render(
      <CanvasPreferencesProvider>
        <StoryCanvas of={optionStory} />
      </CanvasPreferencesProvider>
    )
    expect(mockChannel.emit).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Preferences' }))
    const panel = await screen.findByRole('dialog', { name: 'Preferences' })
    const longText = within(panel).getByRole('switch', { name: 'Long text' })
    await user.click(longText)
    expect(mockChannel.emit).toHaveBeenLastCalledWith('updateStoryArgs', {
      storyId: optionStory.id,
      updatedArgs: { description: 'A long description' },
    })
    await user.click(longText)
    expect(mockChannel.emit).toHaveBeenLastCalledWith('resetStoryArgs', {
      storyId: optionStory.id,
      argNames: ['description'],
    })
  })

  it('shows a plain preview without preferences for content that is not a story', () => {
    contentHeight = 120
    render(
      <Canvas>
        <Canvas.Story>
          <p>Static preview</p>
        </Canvas.Story>
      </Canvas>
    )
    expect(screen.getByText('Static preview')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Preferences' })
    ).not.toBeInTheDocument()
  })

  it('copies the code with our button and announces it', async () => {
    contentHeight = 120
    const writeText = jest.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })
    render(
      <Canvas>
        <Canvas.Source>
          <Source code="const answer = 42" />
        </Canvas.Source>
      </Canvas>
    )
    const button = screen.getByRole('button', { name: 'Copy code' })
    await act(async () => {
      fireEvent.click(button)
    })
    expect(writeText).toHaveBeenCalledWith('const answer = 42')
    expect(screen.getByRole('button', { name: 'Copied!' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Copied!')
  })
})

const Source = ({ code }: { code: string }) => (
  <div>
    <pre>{code}</pre>
  </div>
)
