import { act, fireEvent, render, screen } from '@testing-library/react'
import { Popover } from '../Popover'
import { DEFAULT_CLOSE_DELAY, DEFAULT_OPEN_DELAY } from '../usePopoverHover'

class TestPointerEvent extends MouseEvent {
  pointerType: string
  constructor(type: string, init: PointerEventInit = {}) {
    super(type, init)
    this.pointerType = init.pointerType ?? 'mouse'
  }
}

const originalPointerEvent = window.PointerEvent

beforeAll(() => {
  window.PointerEvent = TestPointerEvent as unknown as typeof PointerEvent
})

afterAll(() => {
  window.PointerEvent = originalPointerEvent
})

beforeEach(() => jest.useFakeTimers())
afterEach(() => jest.useRealTimers())

const advance = (ms: number) =>
  act(() => {
    jest.advanceTimersByTime(ms)
  })

const Hovered = (props: Partial<React.ComponentProps<typeof Popover>>) => (
  <Popover
    openOn="hover"
    aria-label="Profile"
    trigger={<button type="button">Ana</button>}
    {...props}
  >
    <button type="button">Follow</button>
  </Popover>
)

const trigger = () => screen.getByRole('button', { name: 'Ana' })
const dialog = () => screen.queryByRole('dialog', { name: 'Profile' })

describe('Popover openOn hover', () => {
  it('opens after the delay without moving focus and closes after leaving', () => {
    const onOpenChange = jest.fn()
    render(<Hovered onOpenChange={onOpenChange} />)
    fireEvent.pointerEnter(trigger())
    advance(DEFAULT_OPEN_DELAY - 1)
    expect(dialog()).not.toBeInTheDocument()
    advance(1)
    expect(dialog()).toBeInTheDocument()
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole('button', { name: 'Follow' })).not.toHaveFocus()
    fireEvent.pointerLeave(trigger())
    advance(DEFAULT_CLOSE_DELAY)
    expect(dialog()).not.toBeInTheDocument()
    expect(onOpenChange).toHaveBeenLastCalledWith(false)
  })

  it('stays open while the pointer moves into the content', () => {
    render(<Hovered />)
    fireEvent.pointerEnter(trigger())
    advance(DEFAULT_OPEN_DELAY)
    fireEvent.pointerLeave(trigger())
    advance(DEFAULT_CLOSE_DELAY - 50)
    fireEvent.pointerEnter(dialog() as HTMLElement)
    advance(DEFAULT_CLOSE_DELAY)
    expect(dialog()).toBeInTheDocument()
    fireEvent.pointerLeave(dialog() as HTMLElement)
    advance(DEFAULT_CLOSE_DELAY)
    expect(dialog()).not.toBeInTheDocument()
  })

  it('keeps a hover opened popover open when the trigger is clicked', () => {
    render(<Hovered />)
    fireEvent.pointerEnter(trigger())
    advance(DEFAULT_OPEN_DELAY)
    fireEvent.click(trigger())
    expect(dialog()).toBeInTheDocument()
    fireEvent.pointerLeave(trigger())
    advance(DEFAULT_CLOSE_DELAY)
    expect(dialog()).toBeInTheDocument()
  })

  it('still opens on click for keyboard and touch, and ignores touch hover', () => {
    render(<Hovered openDelay={0} />)
    fireEvent.pointerEnter(trigger(), { pointerType: 'touch' })
    advance(10)
    expect(dialog()).not.toBeInTheDocument()
    fireEvent.click(trigger())
    expect(dialog()).toBeInTheDocument()
  })

  it('uses custom delays', () => {
    render(<Hovered openDelay={500} closeDelay={50} />)
    fireEvent.pointerEnter(trigger())
    advance(DEFAULT_OPEN_DELAY)
    expect(dialog()).not.toBeInTheDocument()
    advance(300)
    expect(dialog()).toBeInTheDocument()
    fireEvent.pointerLeave(trigger())
    advance(50)
    expect(dialog()).not.toBeInTheDocument()
  })

  it('does not open on hover in click mode', () => {
    render(<Hovered openOn="click" />)
    fireEvent.pointerEnter(trigger())
    advance(DEFAULT_OPEN_DELAY * 3)
    expect(dialog()).not.toBeInTheDocument()
  })

  it('cancels a pending open when the pointer leaves first', () => {
    render(<Hovered />)
    fireEvent.pointerEnter(trigger())
    advance(DEFAULT_OPEN_DELAY - 50)
    fireEvent.pointerLeave(trigger())
    advance(DEFAULT_OPEN_DELAY)
    expect(dialog()).not.toBeInTheDocument()
  })
})
