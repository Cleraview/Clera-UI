import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Bubble, BubbleGroup, formatBubbleStatusTime } from '..'

jest.setTimeout(20000)

describe('components/Bubble', () => {
  it('renders a received message with name, time and avatar', () => {
    const { container } = render(
      <Bubble name="Dana" time="9:41" avatar={<span data-testid="avatar" />}>
        Hello there
      </Bubble>
    )
    expect(screen.getByText('Hello there')).toHaveClass(
      '[--bubble-bg:var(--background-color-ds-neutral)]'
    )
    expect(screen.getByText('Dana')).toBeInTheDocument()
    expect(screen.getByText('9:41')).toBeInTheDocument()
    expect(screen.getByTestId('avatar')).toBeInTheDocument()
    expect(container.firstChild).toHaveAttribute('data-side', 'start')
  })

  it('uses the primary color on the end side and announces the status', () => {
    render(
      <Bubble side="end" status="read" time="9:42">
        On my way
      </Bubble>
    )
    expect(screen.getByText('On my way')).toHaveClass(
      '[--bubble-bg:var(--background-color-ds-primary-bold)]'
    )
    expect(screen.getByTestId('bubble-status')).toHaveTextContent('Read')
    expect(screen.getByText('Read')).toHaveClass('sr-only')
  })

  it('shows a failed message with a retry action', () => {
    const onRetry = jest.fn()
    render(
      <Bubble side="end" status="error" onRetry={onRetry}>
        Draft
      </Bubble>
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Not sent')
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('shows a typing indicator', () => {
    render(<Bubble typing typingLabel="Dana is typing" />)
    expect(
      screen.getByRole('status', { name: 'Dana is typing' })
    ).toBeInTheDocument()
  })
})

describe('components/BubbleGroup', () => {
  it('positions messages and shows the name first and the avatar and time last', () => {
    render(
      <BubbleGroup name="Dana" avatar={<span data-testid="avatar" />}>
        <Bubble time="9:40">One</Bubble>
        <Bubble time="9:40">Two</Bubble>
        <Bubble time="9:41">Three</Bubble>
      </BubbleGroup>
    )
    expect(screen.getByRole('group', { name: 'Dana' })).toBeInTheDocument()
    expect(screen.getAllByText('Dana')).toHaveLength(1)
    expect(screen.queryByText('9:40')).not.toBeInTheDocument()
    expect(screen.getByText('9:41')).toBeInTheDocument()

    const rows = screen
      .getAllByText(/One|Two|Three/)
      .map(el => el.closest('[data-position]'))
    expect(rows.map(row => row?.getAttribute('data-position'))).toEqual([
      'first',
      'middle',
      'last',
    ])
    expect(screen.getByText('One')).toHaveClass('rounded-bl-sm')
    expect(screen.getByText('Two')).toHaveClass(
      'rounded-tl-sm',
      'rounded-bl-sm'
    )

    const avatars = screen.getAllByTestId('avatar').map(el => el.parentElement)
    expect(avatars[0]).toHaveClass('invisible')
    expect(avatars[2]).not.toHaveClass('invisible')
  })
})

describe('components/Bubble errors in a group', () => {
  it('keeps the error and retry visible on any message of a run', () => {
    const onRetry = jest.fn()
    render(
      <BubbleGroup side="end">
        <Bubble status="error" onRetry={onRetry}>
          First
        </Bubble>
        <Bubble status="sent" time="9:41">
          Second
        </Bubble>
      </BubbleGroup>
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Not sent')
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
    expect(screen.getAllByTestId('bubble-status')).toHaveLength(2)
  })

  it('shows a single reaction or several, with counts', () => {
    const { rerender } = render(
      <Bubble reactions={[{ emoji: '❤️', label: 'Heart' }]}>Hi</Bubble>
    )
    expect(screen.getByRole('group', { name: 'Reactions' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Heart' })).toBeInTheDocument()

    rerender(
      <Bubble
        reactions={[
          { emoji: '👍', count: 3, label: 'Thumbs up' },
          { emoji: '🎉' },
        ]}
      >
        Hi
      </Bubble>
    )
    expect(screen.getByRole('img', { name: 'Thumbs up, 3' })).toHaveTextContent(
      '3'
    )
    expect(screen.getByRole('img', { name: '🎉' })).toBeInTheDocument()
  })

  it('turns reactions into toggle buttons with onReactionClick', () => {
    const onReactionClick = jest.fn()
    const reactions = [{ emoji: '👍', count: 2, selected: true, label: 'Like' }]
    render(
      <Bubble reactions={reactions} onReactionClick={onReactionClick}>
        Hi
      </Bubble>
    )
    const button = screen.getByRole('button', { name: 'Like, 2' })
    expect(button).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(button)
    expect(onReactionClick).toHaveBeenCalledWith(reactions[0], 0)
  })

  it('shows a custom error message and icon', () => {
    render(
      <Bubble
        status="error"
        errorMessage="File is too large"
        statusIcons={{ error: <svg data-testid="error-icon" /> }}
      >
        Hi
      </Bubble>
    )
    const status = screen.getByRole('alert')
    expect(status).toHaveTextContent('File is too large')
    expect(status).toContainElement(screen.getByTestId('error-icon'))
  })

  it('shows only the icon when errorMessage is false and keeps the label for screen readers', () => {
    render(
      <Bubble status="error" errorMessage={false}>
        Hi
      </Bubble>
    )
    const label = screen.getByText('Not sent')
    expect(label).toHaveClass('sr-only')
    expect(screen.getByRole('alert')).toContainElement(label)
  })

  describe('many reactions', () => {
    const many = [
      { emoji: '👍', count: 12, label: 'Thumbs up' },
      { emoji: '❤️', count: 8, label: 'Heart' },
      { emoji: '😂', count: 5, label: 'Laugh' },
      { emoji: '🎉', count: 3, label: 'Party' },
      { emoji: '🔥', count: 2, label: 'Fire' },
      { emoji: '👀', count: 1, selected: true, label: 'Eyes' },
    ]

    it('caps the chips and collapses the rest into +N', () => {
      render(<Bubble reactions={many}>Hi</Bubble>)
      const group = screen.getByRole('group', { name: 'Reactions' })
      expect(group.querySelectorAll('[aria-label]')).toHaveLength(5)
      const overflow = screen.getByTestId('bubble-reactions-overflow')
      expect(overflow).toHaveTextContent('+2')
      expect(overflow).toHaveAccessibleName('2 more reactions')
    })

    it('keeps your own reaction visible when it would be cut off', () => {
      render(<Bubble reactions={many}>Hi</Bubble>)
      expect(screen.getByRole('img', { name: 'Eyes' })).toBeInTheDocument()
      expect(
        screen.queryByRole('img', { name: 'Party, 3' })
      ).not.toBeInTheDocument()
      expect(screen.getByRole('img', { name: 'Laugh, 5' })).toBeInTheDocument()
    })

    it('hands the +N trigger and hidden reactions to renderReactionsOverflow', () => {
      const renderOverflow = jest.fn((trigger: React.ReactElement) => (
        <span data-testid="wrapper">{trigger}</span>
      ))
      render(
        <Bubble
          reactions={many}
          maxReactions={2}
          renderReactionsOverflow={renderOverflow}
        >
          Hi
        </Bubble>
      )
      expect(renderOverflow.mock.calls[0][1].hidden.map(r => r.label)).toEqual([
        'Heart',
        'Laugh',
        'Party',
        'Fire',
      ])
      expect(screen.getByTestId('wrapper')).toContainElement(
        screen.getByRole('button', { name: '4 more reactions' })
      )
    })

    it('opens the hidden reactions in a details popover by default', async () => {
      const onReactionClick = jest.fn()
      render(
        <Bubble
          reactions={many}
          maxReactions={2}
          onReactionClick={onReactionClick}
        >
          Hi
        </Bubble>
      )
      await userEvent.click(
        screen.getByRole('button', { name: '4 more reactions' })
      )
      const details = await screen.findByRole('dialog', { name: 'Reactions' })
      expect(within(details).queryByText('Thumbs up')).not.toBeInTheDocument()
      const party = within(details).getByRole('button', { name: /Party/ })
      expect(party).toHaveAttribute('aria-pressed', 'false')
      await userEvent.click(party)
      expect(onReactionClick).toHaveBeenCalledTimes(1)
      expect(onReactionClick).toHaveBeenCalledWith(many[3], 3)
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('lists who reacted in the summary details with the rest counted', async () => {
      render(
        <Bubble
          reactionsLayout="summary"
          reactions={[
            {
              emoji: '👍',
              count: 4,
              label: 'Like',
              users: [
                { name: 'Ana Lopez', time: '9:40' },
                { id: 'ben', name: 'Ben Ito' },
              ],
            },
            { emoji: '❤️', count: 1, label: 'Love', users: [{ name: 'Cy' }] },
          ]}
        >
          Hi
        </Bubble>
      )
      await userEvent.click(screen.getByTestId('bubble-reactions-summary'))
      const details = await screen.findByRole('dialog', { name: 'Reactions' })
      const likes = within(details).getByRole('list', { name: 'Like' })
      expect(within(likes).getAllByRole('listitem')).toHaveLength(3)
      expect(likes).toHaveTextContent('Ana Lopez9:40')
      expect(likes).toHaveTextContent('Ben Ito')
      expect(likes).toHaveTextContent('and 2 others')
      expect(
        within(details).getByRole('list', { name: 'Love' })
      ).not.toHaveTextContent('other')
      expect(within(details).queryByRole('button')).not.toBeInTheDocument()
    })

    it('takes a custom label for the people not listed', async () => {
      render(
        <Bubble
          reactionsLayout="summary"
          reactionsOthersLabel={count => `+${count} lainnya`}
          reactions={[{ emoji: '👍', count: 2, users: [{ name: 'Ana' }] }]}
        >
          Hi
        </Bubble>
      )
      await userEvent.click(screen.getByTestId('bubble-reactions-summary'))
      expect(await screen.findByRole('dialog')).toHaveTextContent('+1 lainnya')
    })

    it('opens the details of one chip when it has users and is not clickable', async () => {
      render(
        <Bubble
          reactions={[
            { emoji: '👍', count: 2, label: 'Like', users: [{ name: 'Ana' }] },
            { emoji: '❤️', label: 'Love' },
          ]}
        >
          Hi
        </Bubble>
      )
      expect(screen.getByRole('img', { name: 'Love' })).toBeInTheDocument()
      const like = screen.getByRole('button', { name: 'Like, 2' })
      expect(like).toHaveAttribute('aria-haspopup', 'dialog')
      await userEvent.click(like)
      const details = await screen.findByRole('dialog', { name: 'Reactions' })
      expect(details).toHaveTextContent('Ana')
      expect(details).not.toHaveTextContent('Love')
    })

    it('keeps chips as toggles when onReactionClick is set even with users', async () => {
      const onReactionClick = jest.fn()
      render(
        <Bubble
          onReactionClick={onReactionClick}
          reactions={[{ emoji: '👍', label: 'Like', users: [{ name: 'Ana' }] }]}
        >
          Hi
        </Bubble>
      )
      await userEvent.click(screen.getByRole('button', { name: 'Like' }))
      expect(onReactionClick).toHaveBeenCalledTimes(1)
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    it('summarises every reaction in one pill with the top three and the total', () => {
      render(
        <Bubble reactions={many} reactionsLayout="summary">
          Hi
        </Bubble>
      )
      const summary = screen.getByTestId('bubble-reactions-summary')
      expect(summary).toHaveTextContent('👍❤️😂31')
      expect(summary).not.toHaveTextContent('🎉')
      expect(summary).toHaveAccessibleName(
        'Reactions, 31, Thumbs up, 12, Heart, 8, Laugh, 5, Party, 3, Fire, 2, Eyes'
      )
    })

    it('sizes each summary emoji on its own so the stack does not overlap the total', () => {
      render(
        <Bubble reactions={many} reactionsLayout="summary">
          Hi
        </Bubble>
      )
      const summary = screen.getByTestId('bubble-reactions-summary')
      const thumbs = within(summary).getByText('👍')
      expect(thumbs).toHaveClass('size-3')
      let wrapper = thumbs.parentElement
      while (wrapper && wrapper !== summary) {
        expect(wrapper).not.toHaveClass('size-3')
        wrapper = wrapper.parentElement
      }
    })

    it('shortens large counts', () => {
      render(
        <Bubble reactions={[{ emoji: '👍', count: 1250, label: 'Like' }]}>
          Hi
        </Bubble>
      )
      expect(screen.getByRole('img', { name: 'Like, 1250' })).toHaveTextContent(
        '1.3K'
      )
    })
  })

  it('points a tail at the sender on the last message of a run', () => {
    render(
      <BubbleGroup name="Dana" tail>
        <Bubble>One</Bubble>
        <Bubble>Two</Bubble>
      </BubbleGroup>
    )
    const tails = screen.getAllByTestId('bubble-tail')
    expect(tails).toHaveLength(1)
    expect(screen.getByText('Two')).toContainElement(tails[0])
    expect(screen.getByText('Two')).toHaveClass('rounded-bl-none')
  })

  it('mirrors the tail for your own messages and skips it without the prop', () => {
    const { rerender } = render(<Bubble side="end">Hi</Bubble>)
    expect(screen.queryByTestId('bubble-tail')).not.toBeInTheDocument()
    rerender(
      <Bubble side="end" tail>
        Hi
      </Bubble>
    )
    expect(screen.getByTestId('bubble-tail')).toHaveClass('-scale-x-100')
    expect(screen.getByText('Hi')).toHaveClass('rounded-br-none')
  })

  it('reserves room for the tail on every message of a run', () => {
    render(
      <BubbleGroup tail>
        <Bubble>One</Bubble>
        <Bubble>Two</Bubble>
      </BubbleGroup>
    )
    expect(screen.getByText('One')).toHaveClass('ms-2')
    expect(screen.getByText('Two')).toHaveClass('ms-2')
  })

  describe('upload progress', () => {
    it('shows a bar with the current value', () => {
      render(<Bubble progress={42}>file.pdf</Bubble>)
      const bar = screen.getByRole('progressbar', { name: 'Uploading' })
      expect(bar).toHaveAttribute('aria-valuenow', '42')
      expect(bar.firstElementChild).toHaveStyle({ width: '42%' })
    })

    it('shows an indeterminate loader for null', () => {
      render(
        <Bubble progress={null} progressLabel="Preparing">
          file.pdf
        </Bubble>
      )
      expect(
        screen.getByRole('progressbar', { name: 'Preparing' })
      ).not.toHaveAttribute('aria-valuenow')
    })

    it('traces the bubble with the border variant', () => {
      render(
        <Bubble progress={60} progressVariant="border">
          file.pdf
        </Bubble>
      )
      expect(screen.getByTestId('progress-border')).toContainElement(
        screen.getByText('file.pdf')
      )
    })

    it('covers the bubble with a skeleton and the percent', () => {
      render(
        <Bubble progress={75} progressVariant="skeleton">
          photo
        </Bubble>
      )
      expect(screen.getByRole('progressbar')).toHaveTextContent('75%')
    })
  })

  it('places actions inside the bubble when asked', () => {
    render(
      <Bubble
        actionsPlacement="inside"
        actions={<button type="button">Download</button>}
      >
        Contract
      </Bubble>
    )
    const row = screen.getByText('Contract').parentElement
    expect(row).toContainElement(
      screen.getByRole('button', { name: 'Download' })
    )
    expect(row).toHaveClass('items-center')
  })

  it('floats actions in a toolbar on a corner of the bubble', () => {
    render(
      <Bubble
        actionsPlacement="top-left"
        actions={<button type="button">React</button>}
      >
        Hi
      </Bubble>
    )
    const toolbar = screen.getByTestId('bubble-corner-actions')
    expect(toolbar).toHaveClass('-top-4', 'left-2')
    expect(screen.getByText('Hi')).toContainElement(toolbar)
  })

  describe('reaction tooltip', () => {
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

    const liked = {
      emoji: '👍',
      count: 5,
      label: 'Like',
      users: [
        { name: 'Ana' },
        { name: 'Ben' },
        { name: 'Cy' },
        { name: 'Dee' },
      ],
    }

    it('names who reacted on hover and opens the details on click', async () => {
      render(<Bubble reactions={[liked]}>Hi</Bubble>)
      const chip = screen.getByRole('button', { name: 'Like, 5' })
      await userEvent.hover(chip)
      const tooltip = await screen.findByRole('tooltip')
      expect(tooltip).toHaveTextContent('LikeAna, Ben, Cy and 2 others')
      await userEvent.click(chip)
      expect(
        await screen.findByRole('dialog', { name: 'Reactions' })
      ).toHaveTextContent('Dee')
    })

    it('joins short lists with and', async () => {
      render(
        <Bubble
          reactions={[
            {
              emoji: '❤️',
              count: 2,
              users: [{ name: 'Ana' }, { name: 'Ben' }],
            },
          ]}
        >
          Hi
        </Bubble>
      )
      await userEvent.hover(screen.getByRole('button', { name: 'Love, 2' }))
      expect(await screen.findByRole('tooltip')).toHaveTextContent(
        'LoveAna and Ben'
      )
    })

    it('shows the tooltip on toggle chips too', async () => {
      const onReactionClick = jest.fn()
      render(
        <Bubble reactions={[liked]} onReactionClick={onReactionClick}>
          Hi
        </Bubble>
      )
      const chip = screen.getByRole('button', { name: 'Like, 5' })
      await userEvent.hover(chip)
      expect(await screen.findByRole('tooltip')).toHaveTextContent('Ana')
      await userEvent.click(chip)
      expect(onReactionClick).toHaveBeenCalledTimes(1)
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    it('can be turned off or replaced', async () => {
      const { rerender } = render(
        <Bubble reactions={[liked]} reactionsTooltip={false}>
          Hi
        </Bubble>
      )
      await userEvent.hover(screen.getByRole('button', { name: 'Like, 5' }))
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
      rerender(
        <Bubble
          reactions={[liked]}
          reactionsTooltip={reaction => `${reaction.users?.length} people`}
        >
          Hi
        </Bubble>
      )
      await userEvent.unhover(screen.getByRole('button', { name: 'Like, 5' }))
      await userEvent.hover(screen.getByRole('button', { name: 'Like, 5' }))
      expect(await screen.findByRole('tooltip')).toHaveTextContent('4 people')
    })

    it('shows only the name for reactions without users', async () => {
      render(<Bubble reactions={[{ emoji: '👍', label: 'Like' }]}>Hi</Bubble>)
      await userEvent.hover(screen.getByRole('img', { name: 'Like' }))
      expect(await screen.findByRole('tooltip')).toHaveTextContent(/^Like$/)
    })
  })

  describe('status time', () => {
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

    const readAt = new Date(2026, 0, 5, 16, 32)

    it('shows when the status changed in a tooltip and to screen readers', async () => {
      render(
        <Bubble side="end" status="read" statusTime={readAt} time="9:42">
          Hi
        </Bubble>
      )
      const status = screen.getByTestId('bubble-status')
      expect(status).toHaveTextContent(/^Read on .*2026 at /)
      await userEvent.hover(status)
      const tooltip = await screen.findByRole('tooltip')
      expect(tooltip).toHaveTextContent(/^Read on .*2026 at /)
      expect(formatBubbleStatusTime(readAt, 'read', 'Read')).toBe(
        tooltip.textContent
      )
    })

    it('accepts timestamps and date strings', () => {
      const { rerender } = render(
        <Bubble status="sent" statusTime={readAt.getTime()}>
          Hi
        </Bubble>
      )
      expect(screen.getByTestId('bubble-status')).toHaveTextContent(
        /^Sent on .*2026/
      )
      rerender(
        <Bubble status="delivered" statusTime={readAt.toISOString()}>
          Hi
        </Bubble>
      )
      expect(screen.getByTestId('bubble-status')).toHaveTextContent(
        /^Delivered on .*2026/
      )
    })

    it('shows a string that is not a date as it is', () => {
      render(
        <Bubble status="read" statusTime="Seen yesterday">
          Hi
        </Bubble>
      )
      expect(screen.getByTestId('bubble-status')).toHaveTextContent(
        'Seen yesterday'
      )
    })

    it('uses a custom formatter and the custom status labels', () => {
      const format = jest.fn(
        (_time: Date, status: string, label: string) => `${label}|${status}`
      )
      render(
        <Bubble
          status="read"
          statusLabels={{ read: 'Dibaca' }}
          statusTime={readAt}
          formatStatusTime={format}
        >
          Hi
        </Bubble>
      )
      expect(format).toHaveBeenCalledWith(readAt, 'read', 'Dibaca')
      expect(screen.getByTestId('bubble-status')).toHaveTextContent(
        'Dibaca|read'
      )
    })

    it('keeps the visible error text and adds the time in a tooltip', async () => {
      render(
        <Bubble status="error" statusTime={readAt}>
          Hi
        </Bubble>
      )
      const status = screen.getByRole('alert')
      expect(status).toHaveTextContent('Not sent')
      expect(status).not.toHaveTextContent('2026')
      await userEvent.hover(status)
      expect(await screen.findByRole('tooltip')).toHaveTextContent(
        /^Not sent on /
      )
    })

    it('has no tooltip without a status time', async () => {
      render(<Bubble status="read">Hi</Bubble>)
      await userEvent.hover(screen.getByTestId('bubble-status'))
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    })
  })

  it('uses custom icons for any status', () => {
    render(
      <Bubble status="read" statusIcons={{ read: <svg data-testid="seen" /> }}>
        Hi
      </Bubble>
    )
    expect(screen.getByTestId('bubble-status')).toContainElement(
      screen.getByTestId('seen')
    )
  })

  it('renders the ghost variant without a tail', () => {
    render(
      <Bubble variant="ghost" tail>
        Plain text
      </Bubble>
    )
    expect(screen.getByText('Plain text')).toHaveClass('bg-transparent')
    expect(screen.queryByTestId('bubble-tail')).not.toBeInTheDocument()
  })

  it('lines the name, text, time and reactions up on one edge for ghost', () => {
    render(
      <Bubble
        variant="ghost"
        name="Amara Okafor"
        time="9:36 AM"
        timePlacement="bottom-left"
        tail
        reactions={[{ emoji: '👍', count: 1, label: 'Thumbs up' }]}
      >
        Plain text
      </Bubble>
    )
    expect(screen.getByText('Amara Okafor')).not.toHaveClass('px-space-sm')
    expect(screen.getByText('Plain text')).not.toHaveClass('px-3')
    expect(screen.getByText('Plain text')).not.toHaveClass('ms-2')
    expect(screen.getByTestId('bubble-time').parentElement).not.toHaveClass(
      'px-space-xs'
    )
    const chips = screen.getByTestId('bubble-reactions')
    expect(chips).not.toHaveClass('px-space-sm')
    expect(chips).not.toHaveClass('-mt-2.5')
  })
})
