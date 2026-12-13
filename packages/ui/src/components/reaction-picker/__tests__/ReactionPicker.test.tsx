import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { useRef, useState } from 'react'
import {
  ReactionPicker,
  REACTION_PICKER_CLOSE_DELAY,
  REACTION_PICKER_LONG_PRESS_DELAY,
  REACTION_PICKER_OPEN_DELAY,
  type ReactionPickerProps,
} from '..'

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
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
})

afterAll(() => {
  window.PointerEvent = originalPointerEvent
  delete (global as { ResizeObserver?: unknown }).ResizeObserver
})

beforeEach(() => jest.useFakeTimers())
afterEach(() => jest.useRealTimers())

const advance = (ms: number) =>
  act(() => {
    jest.advanceTimersByTime(ms)
  })

const picker = () => screen.queryByRole('toolbar')
const like = () => screen.getByRole('button', { name: 'Like post' })

const Post = ({
  onLike = jest.fn(),
  ...props
}: Partial<ReactionPickerProps> & { onLike?: () => void }) => (
  <ReactionPicker
    trigger={
      <button type="button" onClick={onLike}>
        Like post
      </button>
    }
    {...props}
  />
)

describe('components/ReactionPicker', () => {
  it('opens on hover after the delay and closes after leaving', () => {
    render(<Post />)
    fireEvent.pointerEnter(like())
    advance(REACTION_PICKER_OPEN_DELAY - 1)
    expect(picker()).not.toBeInTheDocument()
    advance(1)
    expect(picker()).toHaveAttribute('aria-label', 'Reactions')
    expect(like()).toHaveAttribute('aria-expanded', 'true')
    expect(document.body).toHaveFocus()

    fireEvent.pointerLeave(like())
    fireEvent.pointerEnter(picker() as HTMLElement)
    advance(REACTION_PICKER_CLOSE_DELAY)
    expect(picker()).toBeInTheDocument()

    fireEvent.pointerLeave(picker() as HTMLElement)
    advance(REACTION_PICKER_CLOSE_DELAY)
    expect(picker()).not.toBeInTheDocument()
  })

  it('ignores hover from touch', () => {
    render(<Post />)
    fireEvent.pointerEnter(like(), { pointerType: 'touch' })
    advance(REACTION_PICKER_OPEN_DELAY)
    expect(picker()).not.toBeInTheDocument()
  })

  it('leaves the trigger click to the trigger without click in openOn', () => {
    const onLike = jest.fn()
    render(<Post onLike={onLike} />)
    fireEvent.click(like())
    expect(onLike).toHaveBeenCalledTimes(1)
    expect(picker()).not.toBeInTheDocument()
  })

  it('cancels a pending hover open when the trigger is clicked', () => {
    const onLike = jest.fn()
    render(<Post onLike={onLike} />)
    fireEvent.pointerEnter(like())
    advance(REACTION_PICKER_OPEN_DELAY / 2)
    fireEvent.click(like())
    advance(REACTION_PICKER_OPEN_DELAY)
    expect(onLike).toHaveBeenCalledTimes(1)
    expect(picker()).not.toBeInTheDocument()
  })

  it('toggles on click with click in openOn', () => {
    render(<Post openOn="click" />)
    fireEvent.click(like())
    expect(picker()).toBeInTheDocument()
    fireEvent.click(like())
    expect(picker()).not.toBeInTheDocument()
  })

  it('opens on long press and swallows the click that ends it', () => {
    const onLike = jest.fn()
    render(<Post onLike={onLike} />)
    fireEvent.pointerDown(like(), { button: 0, clientX: 5, clientY: 5 })
    advance(REACTION_PICKER_LONG_PRESS_DELAY)
    expect(picker()).toBeInTheDocument()
    fireEvent.pointerUp(like())
    fireEvent.click(like())
    expect(onLike).not.toHaveBeenCalled()
    fireEvent.click(like())
    expect(onLike).toHaveBeenCalledTimes(1)
  })

  it('cancels a long press when the pointer moves', () => {
    render(<Post />)
    fireEvent.pointerDown(like(), { button: 0, clientX: 5, clientY: 5 })
    fireEvent.pointerMove(like(), { clientX: 40, clientY: 5 })
    advance(REACTION_PICKER_LONG_PRESS_DELAY)
    expect(picker()).not.toBeInTheDocument()
  })

  it('opens from the keyboard toward its side and returns focus on Escape', () => {
    render(<Post />)
    like().focus()
    fireEvent.keyDown(like(), { key: 'ArrowUp' })
    const options = within(picker() as HTMLElement).getAllByRole('button')
    expect(options[0]).toHaveFocus()
    fireEvent.keyDown(picker() as HTMLElement, { key: 'ArrowRight' })
    expect(options[1]).toHaveFocus()
    fireEvent.keyDown(picker() as HTMLElement, { key: 'End' })
    expect(options[options.length - 1]).toHaveFocus()
    fireEvent.keyDown(picker() as HTMLElement, { key: 'Escape' })
    expect(picker()).not.toBeInTheDocument()
    expect(like()).toHaveFocus()
  })

  it('uses ArrowDown when it opens below', () => {
    render(<Post side="bottom" />)
    fireEvent.keyDown(like(), { key: 'ArrowUp' })
    expect(picker()).not.toBeInTheDocument()
    fireEvent.keyDown(like(), { key: 'ArrowDown' })
    expect(picker()).toBeInTheDocument()
  })

  it('reports the pick and closes, or stays open without closeOnPick', () => {
    const onPick = jest.fn()
    const { rerender } = render(<Post openOn="click" onPick={onPick} />)
    fireEvent.click(like())
    fireEvent.click(screen.getByRole('button', { name: 'Love' }))
    expect(onPick).toHaveBeenCalledWith('❤️', { emoji: '❤️', label: 'Love' })
    expect(picker()).not.toBeInTheDocument()

    rerender(<Post openOn="click" onPick={onPick} closeOnPick={false} />)
    fireEvent.click(like())
    fireEvent.click(screen.getByRole('button', { name: 'Love' }))
    expect(picker()).toBeInTheDocument()
  })

  it('marks selected options as pressed only when selected is given', () => {
    const { rerender } = render(<Post defaultOpen />)
    expect(screen.getByRole('button', { name: 'Like' })).not.toHaveAttribute(
      'aria-pressed'
    )
    rerender(<Post defaultOpen selected={['👍']} />)
    expect(screen.getByRole('button', { name: 'Like' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
    expect(screen.getByRole('button', { name: 'Like' }).className).toContain(
      'bg-ds-selected'
    )
    expect(screen.getByRole('button', { name: 'Love' })).toHaveAttribute(
      'aria-pressed',
      'false'
    )
  })

  it('renders icons of any kind in place of the emoji', () => {
    render(
      <Post
        defaultOpen
        options={[
          '🎉',
          {
            emoji: '🔥',
            label: 'Fire',
            icon: <img alt="" src="fire.gif" data-testid="gif" />,
          },
          {
            emoji: '⚡',
            label: 'Zap',
            icon: <svg data-testid="svg" />,
          },
        ]}
      />
    )
    expect(screen.getByRole('button', { name: '🎉' })).toHaveTextContent('🎉')
    const fire = screen.getByRole('button', { name: 'Fire' })
    expect(within(fire).getByTestId('gif')).toBeInTheDocument()
    expect(fire).not.toHaveTextContent('🔥')
    expect(
      within(screen.getByRole('button', { name: 'Zap' })).getByTestId('svg')
    ).toBeInTheDocument()
  })

  it('applies size, animation and hover effect', () => {
    const { rerender } = render(<Post defaultOpen />)
    const option = () => screen.getByRole('button', { name: 'Like' })
    expect(picker()).toHaveAttribute('data-size', 'md')
    expect(option().className).toContain('size-8')
    expect(option().className).toContain('hover:scale-125')
    expect(option().className).toContain('animate-ds-pop-in')
    expect(option().className).not.toContain('hover:bg')
    expect(option().style.animationDelay).toBe('0ms')

    rerender(<Post defaultOpen size="lg" animation="none" hoverEffect="none" />)
    expect(picker()).toHaveAttribute('data-size', 'lg')
    expect(picker()?.className).toContain('animate-none!')
    expect(option().className).toContain('size-11')
    expect(option().className).not.toContain('hover:scale-125')
    expect(option().className).not.toContain('animate-ds-pop-in')
    expect(option().style.animationDelay).toBe('')

    rerender(<Post defaultOpen size="sm" />)
    expect(option().className).toContain('size-7')
  })

  it('has no tooltips by default and shows labels with tooltip', () => {
    const { rerender } = render(<Post defaultOpen />)
    act(() => screen.getByRole('button', { name: 'Love' }).focus())
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()

    rerender(<Post defaultOpen tooltip />)
    act(() => screen.getByRole('button', { name: 'Love' }).focus())
    expect(screen.getByRole('tooltip')).toHaveTextContent('Love')
  })

  it('renders custom tooltip content', () => {
    render(
      <Post
        defaultOpen
        tooltip={option => `React with ${option.label}`}
        options={[{ emoji: '🙏', label: 'Thanks' }]}
      />
    )
    act(() => screen.getByRole('button', { name: 'Thanks' }).focus())
    expect(screen.getByRole('tooltip')).toHaveTextContent('React with Thanks')
  })

  it('prefers the tooltip of an option', () => {
    render(
      <Post
        defaultOpen
        tooltip
        options={[{ emoji: '🙏', label: 'Thanks', tooltip: 'Say thanks' }]}
      />
    )
    act(() => screen.getByRole('button', { name: 'Thanks' }).focus())
    expect(screen.getByRole('tooltip')).toHaveTextContent('Say thanks')
  })

  it('attaches to an anchor and follows a controlled open', () => {
    const onOpenChange = jest.fn()
    const Anchored = ({ open }: { open: boolean }) => {
      const anchor = useRef<HTMLDivElement>(null)
      return (
        <>
          <div ref={anchor}>Message</div>
          <ReactionPicker
            anchor={anchor}
            openOn="manual"
            open={open}
            onOpenChange={onOpenChange}
            label="Add reaction"
          />
        </>
      )
    }
    const { rerender } = render(<Anchored open={false} />)
    expect(picker()).not.toBeInTheDocument()
    rerender(<Anchored open />)
    expect(
      screen.getByRole('toolbar', { name: 'Add reaction' })
    ).toBeInTheDocument()
    fireEvent.keyDown(picker() as HTMLElement, { key: 'Escape' })
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(picker()).toBeInTheDocument()
  })

  it('closes from a separate toggle button ignored in onInteractOutside', () => {
    const Toggled = () => {
      const anchor = useRef<HTMLDivElement>(null)
      const toggle = useRef<HTMLButtonElement>(null)
      const [open, setOpen] = useState(false)
      return (
        <>
          <div ref={anchor}>Card</div>
          <button type="button" ref={toggle} onClick={() => setOpen(!open)}>
            Toggle
          </button>
          <ReactionPicker
            anchor={anchor}
            openOn="manual"
            open={open}
            onOpenChange={setOpen}
            onInteractOutside={event => {
              if (toggle.current?.contains(event.target as Node))
                event.preventDefault()
            }}
          />
        </>
      )
    }
    render(<Toggled />)
    const toggle = screen.getByRole('button', { name: 'Toggle' })
    fireEvent.click(toggle)
    expect(picker()).toBeInTheDocument()
    advance(1)
    fireEvent.pointerDown(toggle)
    expect(picker()).toBeInTheDocument()
    fireEvent.click(toggle)
    expect(picker()).not.toBeInTheDocument()

    fireEvent.click(toggle)
    advance(1)
    fireEvent.pointerDown(document.body)
    expect(picker()).not.toBeInTheDocument()
  })

  it('keeps the trigger ref and handlers', () => {
    const ref = jest.fn()
    const onPointerEnter = jest.fn()
    render(
      <ReactionPicker
        trigger={
          <button type="button" ref={ref} onPointerEnter={onPointerEnter}>
            Like post
          </button>
        }
      />
    )
    fireEvent.pointerEnter(like())
    expect(onPointerEnter).toHaveBeenCalled()
    expect(ref).toHaveBeenCalledWith(like())
    expect(like()).toHaveAttribute('aria-haspopup', 'true')
  })
})
