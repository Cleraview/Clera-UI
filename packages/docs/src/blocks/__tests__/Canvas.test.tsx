import { act, fireEvent, render, screen } from '@testing-library/react'
import { Canvas, COLLAPSE_TOLERANCE, COLLAPSED_HEIGHT } from '../Canvas'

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
})
