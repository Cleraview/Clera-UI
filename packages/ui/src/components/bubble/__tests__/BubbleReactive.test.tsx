import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { Bubble, toggleReaction, type BubbleReaction } from '..'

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

const me = { id: 'me', name: 'You' }

const pick = (name: string) => {
  fireEvent.click(screen.getByRole('button', { name: 'Add reaction' }))
  const toolbar = screen.getByRole('toolbar', { name: 'Add reaction' })
  fireEvent.click(within(toolbar).getByRole('button', { name }))
}

const chip = (name: string) =>
  screen
    .getAllByTestId('bubble-reaction')
    .find(element =>
      element.getAttribute('aria-label')?.startsWith(name)
    ) as HTMLElement

describe('toggleReaction', () => {
  const heart: BubbleReaction = { emoji: '❤️', count: 2, label: 'Heart' }

  it('adds a new reaction as selected with a count of one', () => {
    expect(toggleReaction([heart], '🎉', { label: 'Party' })).toEqual([
      heart,
      { emoji: '🎉', count: 1, selected: true, label: 'Party' },
    ])
  })

  it('selects and unselects an existing reaction', () => {
    const on = toggleReaction([heart], '❤️')
    expect(on[0]).toMatchObject({ selected: true, count: 3 })
    expect(toggleReaction(on, '❤️')[0]).toMatchObject({
      selected: false,
      count: 2,
    })
  })

  it('removes a reaction when its count drops to zero', () => {
    expect(
      toggleReaction([{ emoji: '👍', count: 1, selected: true }], '👍')
    ).toEqual([])
  })

  it('only adds with onlyAdd', () => {
    const reactions = [{ ...heart, selected: true }]
    expect(toggleReaction(reactions, '❤️', { onlyAdd: true })).toBe(reactions)
  })

  it('adds and removes the user', () => {
    const ana = { name: 'Ana' }
    const on = toggleReaction([{ ...heart, users: [ana] }], '❤️', { user: me })
    expect(on[0].users).toEqual([me, ana])
    expect(toggleReaction(on, '❤️', { user: me })[0].users).toEqual([ana])
  })

  it('matches element emoji by reference and ignores unknown elements', () => {
    const icon = <svg />
    const custom = { emoji: icon, count: 2 }
    expect(toggleReaction([custom], icon)[0]).toMatchObject({
      selected: true,
      count: 3,
    })
    expect(toggleReaction([custom], <svg />)).toEqual([custom])
  })
})

describe('components/Bubble reactive mode', () => {
  it('adds a picked reaction on its own and reports the change', () => {
    const onReactionsChange = jest.fn()
    render(
      <Bubble
        defaultReactions={[]}
        quickReactions={[{ emoji: '🎉', label: 'Party' }]}
        onReactionsChange={onReactionsChange}
      >
        Hello
      </Bubble>
    )
    pick('Party')
    expect(chip('Party')).toHaveAttribute('aria-pressed', 'true')
    expect(onReactionsChange).toHaveBeenCalledWith(
      [{ emoji: '🎉', count: 1, selected: true, label: 'Party' }],
      { emoji: '🎉', selected: true, source: 'picker' }
    )
  })

  it('turns chips into toggles that update the count', () => {
    const onReactionsChange = jest.fn()
    const onReactionClick = jest.fn()
    render(
      <Bubble
        defaultReactions={[{ emoji: '❤️', count: 2, label: 'Heart' }]}
        onReactionsChange={onReactionsChange}
        onReactionClick={onReactionClick}
      >
        Hello
      </Bubble>
    )
    fireEvent.click(chip('Heart'))
    expect(chip('Heart')).toHaveAttribute('aria-pressed', 'true')
    expect(chip('Heart')).toHaveAttribute('aria-label', 'Heart, 3')
    expect(onReactionClick).toHaveBeenCalledWith(
      expect.objectContaining({ emoji: '❤️' }),
      0
    )
    expect(onReactionsChange).toHaveBeenLastCalledWith(
      [{ emoji: '❤️', count: 3, label: 'Heart', selected: true }],
      { emoji: '❤️', selected: true, source: 'chip' }
    )
    fireEvent.click(chip('Heart'))
    expect(chip('Heart')).toHaveAttribute('aria-pressed', 'false')
    expect(chip('Heart')).toHaveAttribute('aria-label', 'Heart, 2')
  })

  it('only adds on double click', () => {
    const onReactionsChange = jest.fn()
    render(
      <Bubble
        defaultReactions={[]}
        reactionTrigger="doubleclick"
        onReactionsChange={onReactionsChange}
      >
        Hello
      </Bubble>
    )
    fireEvent.click(screen.getByText('Hello'), { detail: 2 })
    fireEvent.click(screen.getByText('Hello'), { detail: 2 })
    expect(onReactionsChange).toHaveBeenCalledTimes(1)
    expect(onReactionsChange).toHaveBeenCalledWith(
      [{ emoji: '❤️', count: 1, selected: true, label: 'Love' }],
      { emoji: '❤️', selected: true, source: 'doubleclick' }
    )
    act(() => {
      jest.advanceTimersByTime(900)
    })
  })

  it('adds the reaction user to the list of people', () => {
    const onReactionsChange = jest.fn()
    render(
      <Bubble
        defaultReactions={[
          { emoji: '❤️', count: 1, label: 'Heart', users: [{ name: 'Ana' }] },
        ]}
        reactionUser={me}
        onReactionsChange={onReactionsChange}
      >
        Hello
      </Bubble>
    )
    fireEvent.click(chip('Heart'))
    expect(onReactionsChange.mock.calls[0][0][0].users).toEqual([
      me,
      { name: 'Ana' },
    ])
  })

  it('leaves controlled reactions to the parent', () => {
    const onReactionsChange = jest.fn()
    const reactions = [{ emoji: '❤️', count: 2, label: 'Heart' }]
    const { rerender } = render(
      <Bubble reactions={reactions} onReactionsChange={onReactionsChange}>
        Hello
      </Bubble>
    )
    fireEvent.click(chip('Heart'))
    expect(onReactionsChange).toHaveBeenCalledTimes(1)
    expect(chip('Heart')).toHaveAttribute('aria-pressed', 'false')
    rerender(
      <Bubble
        reactions={onReactionsChange.mock.calls[0][0]}
        onReactionsChange={onReactionsChange}
      >
        Hello
      </Bubble>
    )
    expect(chip('Heart')).toHaveAttribute('aria-pressed', 'true')
  })

  it('keeps chips static and the picker off without reactive props', () => {
    render(<Bubble reactions={[{ emoji: '❤️', label: 'Heart' }]}>Hello</Bubble>)
    expect(
      screen.queryByRole('button', { name: 'Add reaction' })
    ).not.toBeInTheDocument()
    expect(chip('Heart')).not.toHaveAttribute('aria-pressed')
  })
})

describe('components/Bubble reaction icons', () => {
  const likeIcon = <img alt="" src="like.webp" data-testid="like-icon" />
  const quick = [{ emoji: '👍', label: 'Like', icon: likeIcon }]

  it('shows the icon in the picker', () => {
    render(
      <Bubble defaultReactions={[]} quickReactions={quick}>
        Hello
      </Bubble>
    )
    fireEvent.click(screen.getByRole('button', { name: 'Add reaction' }))
    const toolbar = screen.getByRole('toolbar', { name: 'Add reaction' })
    expect(
      within(within(toolbar).getByRole('button', { name: 'Like' })).getByTestId(
        'like-icon'
      )
    ).toBeInTheDocument()
  })

  it('uses the picker icon for chips with the same emoji and keeps the data plain', () => {
    const onReactionsChange = jest.fn()
    render(
      <Bubble
        defaultReactions={[{ emoji: '👍', count: 2, label: 'Like' }]}
        quickReactions={quick}
        onReactionsChange={onReactionsChange}
      >
        Hello
      </Bubble>
    )
    expect(within(chip('Like')).getByTestId('like-icon')).toBeInTheDocument()
    expect(chip('Like')).not.toHaveTextContent('👍')
    fireEvent.click(chip('Like'))
    expect(onReactionsChange.mock.calls[0][0]).toEqual([
      { emoji: '👍', count: 3, label: 'Like', selected: true },
    ])
  })

  it('prefers the icon set on a reaction', () => {
    render(
      <Bubble
        reactions={[
          {
            emoji: '👍',
            label: 'Like',
            icon: <img alt="" src="own.webp" data-testid="own-icon" />,
          },
        ]}
        quickReactions={quick}
        onReact={jest.fn()}
      >
        Hello
      </Bubble>
    )
    expect(within(chip('Like')).getByTestId('own-icon')).toBeInTheDocument()
    expect(within(chip('Like')).queryByTestId('like-icon')).toBeNull()
  })

  it('floats the icon on double click', () => {
    render(
      <Bubble
        defaultReactions={[]}
        reactionTrigger="doubleclick"
        doubleClickReaction="👍"
        quickReactions={quick}
      >
        Hello
      </Bubble>
    )
    fireEvent.click(screen.getByText('Hello'), { detail: 2 })
    expect(
      within(screen.getByTestId('bubble-heart')).getByTestId('like-icon')
    ).toBeInTheDocument()
    act(() => {
      jest.advanceTimersByTime(900)
    })
  })

  it('shows the icon in the details popover', () => {
    render(
      <Bubble
        reactions={[
          {
            emoji: '👍',
            label: 'Like',
            count: 2,
            users: [{ name: 'Ana' }, { name: 'Ben' }],
          },
        ]}
        quickReactions={quick}
      >
        Hello
      </Bubble>
    )
    fireEvent.click(chip('Like'))
    expect(
      within(screen.getByTestId('bubble-reaction-details')).getByTestId(
        'like-icon'
      )
    ).toBeInTheDocument()
  })
})
