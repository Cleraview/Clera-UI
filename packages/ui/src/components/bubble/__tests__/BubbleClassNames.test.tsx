import { render, screen } from '@testing-library/react'
import { Bubble } from '../Bubble'

describe('Bubble classNames', () => {
  it('applies a class to each slot', () => {
    const { container } = render(
      <Bubble
        avatar={<span>A</span>}
        name="Amara Okafor"
        time="9:36 AM"
        status="read"
        defaultReactions={[{ emoji: '👍', count: 1 }]}
        actions={<button type="button">Reply</button>}
        classNames={{
          root: 'slot-root',
          avatar: 'slot-avatar',
          name: 'slot-name',
          body: 'slot-body',
          time: 'slot-time',
          meta: 'slot-meta',
          status: 'slot-status',
          statusIcon: 'slot-status-icon',
          reactions: 'slot-reactions',
          reactionButton: 'slot-reaction-button',
          actions: 'slot-actions',
        }}
      >
        Hello
      </Bubble>
    )
    expect(container.firstChild).toHaveClass('slot-root')
    expect(container.querySelector('.slot-avatar')).toHaveTextContent('A')
    expect(screen.getByText('Amara Okafor')).toHaveClass('slot-name')
    expect(screen.getByText('Hello')).toHaveClass('slot-body')
    expect(screen.getByTestId('bubble-time')).toHaveClass('slot-time')
    expect(screen.getByTestId('bubble-meta')).toHaveClass('slot-meta')
    expect(screen.getByTestId('bubble-status')).toHaveClass('slot-status')
    expect(
      screen.getByTestId('bubble-status').querySelector('svg')
    ).toHaveClass('slot-status-icon')
    expect(screen.getByTestId('bubble-reactions')).toHaveClass('slot-reactions')
    expect(screen.getByTestId('bubble-reaction-button')).toHaveClass(
      'slot-reaction-button'
    )
    expect(screen.getByTestId('bubble-actions')).toHaveClass('slot-actions')
  })

  it('lets a status class replace the default tick color', () => {
    render(
      <Bubble
        time="9:36 AM"
        status="read"
        classNames={{ status: 'text-ds-success' }}
      >
        Hello
      </Bubble>
    )
    const status = screen.getByTestId('bubble-status')
    expect(status).toHaveClass('text-ds-success')
    expect(status).not.toHaveClass('text-ds-selected')
  })

  it('wraps a custom status icon with the icon class', () => {
    render(
      <Bubble
        time="9:36 AM"
        status="read"
        statusIcons={{ read: <svg data-testid="own-icon" /> }}
        classNames={{ statusIcon: 'size-4' }}
      >
        Hello
      </Bubble>
    )
    expect(screen.getByTestId('own-icon').parentElement).toHaveClass('size-4')
  })

  it('styles the time inside the bubble', () => {
    render(
      <Bubble
        time="9:36 AM"
        timePlacement="inside"
        classNames={{ time: 'text-ds-subtle', meta: 'slot-meta' }}
      >
        Hello
      </Bubble>
    )
    expect(screen.getByTestId('bubble-time')).toHaveClass('text-ds-subtle')
    expect(screen.getByTestId('bubble-inside-meta')).toHaveClass('slot-meta')
  })
})
