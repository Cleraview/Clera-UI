import { act, fireEvent, render, screen } from '@testing-library/react'
import { useEffect } from 'react'
import { Canvas, COLLAPSE_TOLERANCE, COLLAPSED_HEIGHT } from '@/blocks/Canvas'
import {
  CanvasPreferencesProvider,
  useCanvasPreferences,
  type CanvasPreferences,
} from '@/contexts/canvas-preferences/CanvasPreferencesContext'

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

  it('applies the page preferences to the story preview', () => {
    contentHeight = 120
    const Apply = ({ changes }: { changes: Partial<CanvasPreferences> }) => {
      const { update } = useCanvasPreferences()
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
        <Canvas>
          <Canvas.Story>
            <p>Story</p>
          </Canvas.Story>
        </Canvas>
      </CanvasPreferencesProvider>
    )
    const preview = container.querySelector(
      '[data-canvas-preview]'
    ) as HTMLElement
    expect(preview).toHaveAttribute('data-theme', 'dark')
    expect(preview).toHaveAttribute('dir', 'rtl')
    expect(preview).toHaveClass('p-0')
    expect(preview.style.backgroundSize).toBe(
      '32px 32px, 32px 32px, 8px 8px, 8px 8px'
    )
    expect(preview.firstElementChild?.className).toContain('**:outline-1')
  })

  it('keeps the page theme and a plain surface by default', () => {
    contentHeight = 120
    const { container } = render(
      <Canvas>
        <Canvas.Story>
          <p>Story</p>
        </Canvas.Story>
      </Canvas>
    )
    const preview = container.querySelector(
      '[data-canvas-preview]'
    ) as HTMLElement
    expect(preview).not.toHaveAttribute('data-theme')
    expect(preview).toHaveAttribute('dir', 'ltr')
    expect(preview.style.backgroundSize).toBe('')
  })

  it('copies the code with our button and announces it', async () => {
    contentHeight = 120
    const writeText = jest.fn().mockResolvedValue(undefined)
    Object.assign(navigator, { clipboard: { writeText } })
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
