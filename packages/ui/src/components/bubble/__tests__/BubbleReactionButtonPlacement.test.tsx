import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Bubble } from '../Bubble'

describe('Bubble reactionButtonPlacement', () => {
  it('keeps the button with the actions by default', () => {
    render(
      <Bubble defaultReactions={[{ emoji: '👍', count: 1 }]}>Hello</Bubble>
    )
    const button = screen.getByTestId('bubble-reaction-button')
    expect(button).toHaveAttribute('data-placement', 'actions')
    expect(screen.getByTestId('bubble-actions')).toContainElement(button)
  })

  it('moves the button to the end of the reactions row', () => {
    render(
      <Bubble
        reactionButtonPlacement="reactions"
        defaultReactions={[{ emoji: '👍', count: 1 }]}
      >
        Hello
      </Bubble>
    )
    const row = screen.getByTestId('bubble-reactions')
    const button = within(row).getByTestId('bubble-reaction-button')
    expect(button).toHaveAttribute('data-placement', 'reactions')
    expect(row.lastElementChild).toBe(button)
    expect(screen.queryByTestId('bubble-actions')).not.toBeInTheDocument()
  })

  it('works with the summary layout', () => {
    render(
      <Bubble
        reactionButtonPlacement="reactions"
        reactionsLayout="summary"
        defaultReactions={[{ emoji: '👍', count: 1 }]}
      >
        Hello
      </Bubble>
    )
    expect(
      within(screen.getByTestId('bubble-reactions')).getByTestId(
        'bubble-reaction-button'
      )
    ).toBeInTheDocument()
  })

  it('falls back to the actions while there are no reactions', () => {
    render(
      <Bubble reactionButtonPlacement="reactions" defaultReactions={[]}>
        Hello
      </Bubble>
    )
    expect(screen.queryByTestId('bubble-reactions')).not.toBeInTheDocument()
    expect(screen.getByTestId('bubble-reaction-button')).toHaveAttribute(
      'data-placement',
      'actions'
    )
  })

  it('opens the picker from the reactions row', async () => {
    render(
      <Bubble
        reactionButtonPlacement="reactions"
        defaultReactions={[{ emoji: '👍', count: 1 }]}
      >
        Hello
      </Bubble>
    )
    const button = screen.getByTestId('bubble-reaction-button')
    await userEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
  })
})
