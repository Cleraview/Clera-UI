import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { Bubble, type BubbleReaction } from '..'
import {
  HOVER_CLOSE_DELAY,
  HOVER_OPEN_DELAY,
  LONG_PRESS_DELAY,
  DOUBLE_CLICK_WINDOW,
} from '../hooks/useReactionPicker'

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

const picker = () => screen.queryByTestId('bubble-reaction-picker')
const body = () => screen.getByText('Hello')
const column = () => body().parentElement as HTMLElement

describe('components/Bubble motion', () => {
  it('animates in only when animate is set', () => {
    const { rerender } = render(<Bubble>Hello</Bubble>)
    expect(column().className).not.toContain('animate-ds-bubble-in')
    rerender(<Bubble animate>Hello</Bubble>)
    expect(column().className).toContain('animate-ds-bubble-in')
  })

  it('has no picker or reaction button without onReact', () => {
    render(<Bubble>Hello</Bubble>)
    expect(
      screen.queryByRole('button', { name: 'Add reaction' })
    ).not.toBeInTheDocument()
    fireEvent.pointerEnter(column())
    advance(HOVER_OPEN_DELAY)
    expect(picker()).not.toBeInTheDocument()
  })

  describe('reaction picker', () => {
    const reactionButton = () =>
      screen.getByRole('button', { name: 'Add reaction' })

    it('opens when the reaction button is hovered and closes after leaving', () => {
      render(<Bubble onReact={jest.fn()}>Hello</Bubble>)
      fireEvent.pointerEnter(reactionButton())
      advance(HOVER_OPEN_DELAY - 1)
      expect(picker()).not.toBeInTheDocument()
      advance(1)
      expect(picker()).toBeInTheDocument()
      expect(reactionButton()).toHaveAttribute('aria-expanded', 'true')
      fireEvent.pointerLeave(reactionButton())
      advance(HOVER_CLOSE_DELAY)
      expect(picker()).toHaveAttribute('data-state', 'exiting')
      fireEvent.animationEnd(picker() as HTMLElement)
      expect(picker()).not.toBeInTheDocument()
    })

    it('does not open when only the bubble is hovered', () => {
      render(<Bubble onReact={jest.fn()}>Hello</Bubble>)
      fireEvent.pointerEnter(column())
      fireEvent.pointerEnter(body())
      advance(HOVER_OPEN_DELAY * 2)
      expect(picker()).not.toBeInTheDocument()
    })

    it('stays open while the pointer moves from the button into the picker', () => {
      render(<Bubble onReact={jest.fn()}>Hello</Bubble>)
      fireEvent.pointerEnter(reactionButton())
      advance(HOVER_OPEN_DELAY)
      fireEvent.pointerLeave(reactionButton())
      advance(HOVER_CLOSE_DELAY - 50)
      fireEvent.pointerEnter(picker() as HTMLElement)
      advance(HOVER_CLOSE_DELAY)
      expect(picker()).not.toHaveAttribute('data-state', 'exiting')
      fireEvent.pointerLeave(picker() as HTMLElement)
      advance(HOVER_CLOSE_DELAY)
      expect(picker()).toHaveAttribute('data-state', 'exiting')
    })

    it('keeps a hover opened picker open and focuses it when the button is clicked', () => {
      render(<Bubble onReact={jest.fn()}>Hello</Bubble>)
      fireEvent.pointerEnter(reactionButton())
      advance(HOVER_OPEN_DELAY)
      fireEvent.click(reactionButton())
      expect(
        within(picker() as HTMLElement).getAllByRole('button')[0]
      ).toHaveFocus()
      fireEvent.pointerLeave(reactionButton())
      advance(HOVER_CLOSE_DELAY)
      expect(picker()).not.toHaveAttribute('data-state', 'exiting')
    })

    it('anchors the picker to the reaction button when the button opens it', () => {
      const onReact = jest.fn()
      render(<Bubble onReact={onReact}>Hello</Bubble>)
      fireEvent.pointerEnter(reactionButton())
      advance(HOVER_OPEN_DELAY)
      const toolbar = picker() as HTMLElement
      expect(toolbar).toHaveAttribute('data-anchor', 'button')
      expect(toolbar).toHaveClass(
        'left-1/2',
        '-translate-x-1/2',
        'origin-bottom'
      )
      expect(reactionButton().parentElement).toContainElement(toolbar)
      expect(reactionButton()).toHaveAttribute('aria-controls', toolbar.id)

      const love = within(toolbar).getByRole('button', { name: 'Love' })
      fireEvent.pointerDown(love)
      fireEvent.click(love)
      expect(onReact).toHaveBeenCalledWith('❤️', 'picker')
    })

    it('anchors to the button on click and to the bubble when the bubble opens it', () => {
      render(
        <Bubble onReact={jest.fn()} reactionTrigger={['click']}>
          Hello
        </Bubble>
      )
      fireEvent.click(reactionButton())
      expect(picker()).toHaveAttribute('data-anchor', 'button')
      fireEvent.click(reactionButton())
      fireEvent.animationEnd(picker() as HTMLElement)
      fireEvent.click(body())
      expect(picker()).toHaveAttribute('data-anchor', 'bubble')
      expect(column()).toContainElement(picker())
      expect(picker()).toHaveClass('start-0', 'origin-bottom-left')
    })

    it('keeps the bubble anchor for a controlled picker', () => {
      render(
        <Bubble onReact={jest.fn()} reactionTrigger="manual" reactionPickerOpen>
          Hello
        </Bubble>
      )
      expect(picker()).toHaveAttribute('data-anchor', 'bubble')
    })

    it('does not open on hover from touch or without the hover trigger', () => {
      const { rerender } = render(<Bubble onReact={jest.fn()}>Hello</Bubble>)
      fireEvent.pointerEnter(reactionButton(), { pointerType: 'touch' })
      advance(HOVER_OPEN_DELAY)
      expect(picker()).not.toBeInTheDocument()
      rerender(
        <Bubble onReact={jest.fn()} reactionTrigger="click">
          Hello
        </Bubble>
      )
      fireEvent.pointerEnter(reactionButton())
      advance(HOVER_OPEN_DELAY)
      expect(picker()).not.toBeInTheDocument()
    })

    it('opens on a long press and swallows the click that follows', () => {
      const onOpenChange = jest.fn()
      render(
        <Bubble
          onReact={jest.fn()}
          reactionTrigger="longpress"
          onReactionPickerOpenChange={onOpenChange}
        >
          Hello
        </Bubble>
      )
      fireEvent.pointerDown(body(), { button: 0 })
      advance(LONG_PRESS_DELAY)
      expect(picker()).toBeInTheDocument()
      fireEvent.pointerUp(body())
      fireEvent.click(body())
      expect(picker()).toBeInTheDocument()
      expect(onOpenChange).toHaveBeenCalledWith(true)
    })

    it('cancels a long press when the pointer moves', () => {
      render(
        <Bubble onReact={jest.fn()} reactionTrigger="longpress">
          Hello
        </Bubble>
      )
      fireEvent.pointerDown(body(), { button: 0, clientX: 0, clientY: 0 })
      fireEvent.pointerMove(body(), { clientX: 30, clientY: 0 })
      advance(LONG_PRESS_DELAY)
      expect(picker()).not.toBeInTheDocument()
    })

    it('toggles on click', () => {
      render(
        <Bubble onReact={jest.fn()} reactionTrigger="click">
          Hello
        </Bubble>
      )
      fireEvent.click(body())
      expect(picker()).toBeInTheDocument()
      fireEvent.click(body())
      expect(picker()).toHaveAttribute('data-state', 'exiting')
    })

    it('ignores clicks on interactive content inside the bubble', () => {
      render(
        <Bubble onReact={jest.fn()} reactionTrigger="click">
          <button type="button">Play</button>
        </Bubble>
      )
      fireEvent.click(screen.getByRole('button', { name: 'Play' }))
      expect(picker()).not.toBeInTheDocument()
    })

    it('waits for a possible double click when both click and doubleclick are on', () => {
      const onReact = jest.fn()
      render(
        <Bubble onReact={onReact} reactionTrigger={['click', 'doubleclick']}>
          Hello
        </Bubble>
      )
      fireEvent.click(body(), { detail: 1 })
      expect(picker()).not.toBeInTheDocument()
      fireEvent.click(body(), { detail: 2 })
      advance(DOUBLE_CLICK_WINDOW)
      expect(picker()).not.toBeInTheDocument()
      expect(onReact).toHaveBeenCalledWith('❤️', 'doubleclick')

      fireEvent.click(body(), { detail: 1 })
      advance(DOUBLE_CLICK_WINDOW)
      expect(picker()).toBeInTheDocument()
    })

    it('reacts on double click with a heart that floats over the bubble', () => {
      const onReact = jest.fn()
      render(
        <Bubble
          onReact={onReact}
          reactionTrigger="doubleclick"
          doubleClickReaction="🔥"
        >
          Hello
        </Bubble>
      )
      fireEvent.click(body(), { detail: 2 })
      expect(onReact).toHaveBeenCalledWith('🔥', 'doubleclick')
      expect(screen.getByTestId('bubble-heart')).toHaveTextContent('🔥')
      advance(900)
      expect(screen.queryByTestId('bubble-heart')).not.toBeInTheDocument()
    })

    it('stays closed with the manual trigger until opened from props', () => {
      const { rerender } = render(
        <Bubble onReact={jest.fn()} reactionTrigger="manual">
          Hello
        </Bubble>
      )
      fireEvent.pointerEnter(
        screen.getByRole('button', { name: 'Add reaction' })
      )
      fireEvent.click(body())
      advance(HOVER_OPEN_DELAY)
      expect(picker()).not.toBeInTheDocument()
      rerender(
        <Bubble onReact={jest.fn()} reactionTrigger="manual" reactionPickerOpen>
          Hello
        </Bubble>
      )
      expect(picker()).toBeInTheDocument()
    })

    it('opens from the reaction button, focuses the first option and picks a reaction', () => {
      const onReact = jest.fn()
      render(
        <Bubble
          onReact={onReact}
          quickReactions={['👍', { emoji: '🎉', label: 'Party' }]}
          reactions={[{ emoji: '🎉', selected: true }]}
        >
          Hello
        </Bubble>
      )
      const button = screen.getByRole('button', { name: 'Add reaction' })
      expect(button).toHaveAttribute('aria-expanded', 'false')
      fireEvent.click(button)
      expect(button).toHaveAttribute('aria-expanded', 'true')
      const toolbar = screen.getByRole('toolbar', { name: 'Add reaction' })
      expect(button).toHaveAttribute('aria-controls', toolbar.id)
      const options = within(toolbar).getAllByRole('button')
      expect(options[0]).toHaveFocus()
      expect(
        within(toolbar).getByRole('button', { name: 'Party' })
      ).toHaveAttribute('aria-pressed', 'true')

      fireEvent.keyDown(toolbar, { key: 'ArrowRight' })
      expect(options[1]).toHaveFocus()
      fireEvent.keyDown(toolbar, { key: 'ArrowRight' })
      expect(options[0]).toHaveFocus()
      fireEvent.keyDown(toolbar, { key: 'End' })
      expect(options[1]).toHaveFocus()

      fireEvent.click(options[1])
      expect(onReact).toHaveBeenCalledWith('🎉', 'picker')
      expect(button).toHaveAttribute('aria-expanded', 'false')
      expect(button).toHaveFocus()
    })

    it('closes on Escape and on a pointer down outside', () => {
      render(
        <>
          <Bubble onReact={jest.fn()}>Hello</Bubble>
          <p>Outside</p>
        </>
      )
      const button = screen.getByRole('button', { name: 'Add reaction' })
      fireEvent.click(button)
      fireEvent.keyDown(document, { key: 'Escape' })
      expect(button).toHaveAttribute('aria-expanded', 'false')
      expect(button).toHaveFocus()

      fireEvent.click(button)
      fireEvent.pointerDown(screen.getByText('Outside'))
      expect(button).toHaveAttribute('aria-expanded', 'false')
    })

    it('hides the reaction button when reactionButton is off and takes a custom icon', () => {
      const { rerender } = render(
        <Bubble onReact={jest.fn()} reactionButton={false}>
          Hello
        </Bubble>
      )
      expect(
        screen.queryByRole('button', { name: 'Add reaction' })
      ).not.toBeInTheDocument()
      rerender(
        <Bubble
          onReact={jest.fn()}
          reactionButtonIcon={<span data-testid="custom-icon" />}
        >
          Hello
        </Bubble>
      )
      expect(screen.getByTestId('custom-icon')).toBeInTheDocument()
    })

    it('can turn off the highlight of reactions that are already mine', () => {
      const { rerender } = render(
        <Bubble
          onReact={jest.fn()}
          reactionPickerOpen
          quickReactions={[{ emoji: '🎉', label: 'Party' }]}
          reactions={[{ emoji: '🎉', selected: true }]}
        >
          Hello
        </Bubble>
      )
      const party = () =>
        within(screen.getByRole('toolbar')).getByRole('button', {
          name: 'Party',
        })
      expect(party()).toHaveAttribute('aria-pressed', 'true')
      expect(party().className).toContain('bg-ds-selected')
      rerender(
        <Bubble
          onReact={jest.fn()}
          reactionPickerOpen
          reactionPickerHighlight={false}
          quickReactions={[{ emoji: '🎉', label: 'Party' }]}
          reactions={[{ emoji: '🎉', selected: true }]}
        >
          Hello
        </Bubble>
      )
      expect(party()).not.toHaveAttribute('aria-pressed')
      expect(party().className).not.toContain('bg-ds-selected')
    })

    it.each([
      ['top', 'start', ['bottom-full', 'start-0', 'origin-bottom-left']],
      ['top', 'end', ['bottom-full', 'end-0', 'origin-bottom-right']],
      ['bottom', 'start', ['top-full', 'start-0', 'origin-top-left']],
      ['bottom', 'end', ['top-full', 'end-0', 'origin-top-right']],
      ['left', 'start', ['right-full', 'top-1/2', 'origin-right']],
      ['right', 'end', ['left-full', 'top-1/2', 'origin-left']],
    ] as const)(
      'places the picker on the %s of a %s bubble',
      (placement, side, classes) => {
        render(
          <Bubble
            side={side}
            onReact={jest.fn()}
            reactionPickerOpen
            reactionPickerPlacement={placement}
          >
            Hello
          </Bubble>
        )
        const toolbar = screen.getByRole('toolbar')
        expect(toolbar).toHaveAttribute('data-placement', placement)
        expect(toolbar).toHaveClass(...classes)
      }
    )

    it('places the picker on top by default', () => {
      render(
        <Bubble onReact={jest.fn()} reactionPickerOpen>
          Hello
        </Bubble>
      )
      expect(screen.getByRole('toolbar')).toHaveAttribute(
        'data-placement',
        'top'
      )
    })

    it('renders extra picker content', () => {
      render(
        <Bubble
          onReact={jest.fn()}
          reactionPickerOpen
          reactionPickerExtra={<button type="button">More</button>}
        >
          Hello
        </Bubble>
      )
      expect(
        within(screen.getByRole('toolbar')).getByRole('button', {
          name: 'More',
        })
      ).toBeInTheDocument()
    })
  })

  describe('reaction animation', () => {
    const like = (selected: boolean, count = 2): BubbleReaction => ({
      emoji: '👍',
      label: 'Like',
      count,
      selected,
    })

    it('pops and bursts when a reaction becomes selected', () => {
      const { rerender } = render(
        <Bubble reactions={[like(false)]} onReactionClick={jest.fn()}>
          Hello
        </Bubble>
      )
      expect(
        screen.queryByTestId('bubble-reaction-burst')
      ).not.toBeInTheDocument()
      rerender(
        <Bubble reactions={[like(true, 3)]} onReactionClick={jest.fn()}>
          Hello
        </Bubble>
      )
      expect(screen.getByTestId('bubble-reaction-burst')).toBeInTheDocument()
      expect(document.querySelector('.animate-ds-react')).toBeInTheDocument()
      expect(screen.getByTestId('animated-number-leaving')).toHaveTextContent(
        '2'
      )
      advance(700)
      expect(
        screen.queryByTestId('bubble-reaction-burst')
      ).not.toBeInTheDocument()
    })

    it('shrinks without a burst when a reaction is removed', () => {
      const { rerender } = render(
        <Bubble reactions={[like(true)]} onReactionClick={jest.fn()}>
          Hello
        </Bubble>
      )
      rerender(
        <Bubble reactions={[like(false)]} onReactionClick={jest.fn()}>
          Hello
        </Bubble>
      )
      expect(
        screen.queryByTestId('bubble-reaction-burst')
      ).not.toBeInTheDocument()
      expect(document.querySelector('.animate-ds-unreact')).toBeInTheDocument()
    })

    it('only pops with the pop animation and stays still with none', () => {
      const { rerender } = render(
        <Bubble reactions={[like(false)]} reactionAnimation="pop">
          Hello
        </Bubble>
      )
      rerender(
        <Bubble reactions={[like(true)]} reactionAnimation="pop">
          Hello
        </Bubble>
      )
      expect(
        screen.queryByTestId('bubble-reaction-burst')
      ).not.toBeInTheDocument()
      expect(document.querySelector('.animate-ds-react')).toBeInTheDocument()

      advance(700)
      rerender(
        <Bubble reactions={[like(false)]} reactionAnimation="none">
          Hello
        </Bubble>
      )
      expect(
        document.querySelector('.animate-ds-unreact')
      ).not.toBeInTheDocument()
    })

    it('bursts when a new reaction of mine is added and animates chips in and out', () => {
      const party: BubbleReaction = { emoji: '🎉', label: 'Party' }
      const { rerender } = render(<Bubble reactions={[party]}>Hello</Bubble>)
      const chips = () => screen.getAllByTestId('bubble-reaction')
      expect(chips()[0]).toHaveAttribute('data-state', 'entered')

      rerender(<Bubble reactions={[party, { ...like(true, 1) }]}>Hello</Bubble>)
      expect(chips()[1]).toHaveAttribute('data-state', 'entering')
      expect(screen.getByTestId('bubble-reaction-burst')).toBeInTheDocument()

      rerender(<Bubble reactions={[{ ...like(true, 1) }]}>Hello</Bubble>)
      expect(chips()[0]).toHaveAttribute('data-state', 'exiting')
      expect(chips()[0]).toHaveAttribute('aria-hidden', 'true')
      fireEvent.animationEnd(chips()[0])
      expect(chips()).toHaveLength(1)
    })

    it('bursts the summary pill when I react', () => {
      const { rerender } = render(
        <Bubble reactionsLayout="summary" reactions={[like(false, 4)]}>
          Hello
        </Bubble>
      )
      rerender(
        <Bubble reactionsLayout="summary" reactions={[like(true, 5)]}>
          Hello
        </Bubble>
      )
      expect(screen.getByTestId('bubble-reaction-burst')).toBeInTheDocument()
      expect(screen.getByTestId('animated-number-leaving')).toHaveTextContent(
        '4'
      )
    })
  })
})
