import { render, screen } from '@testing-library/react'
import { Bubble } from '../Bubble'
import { BubbleGroup } from '../BubbleGroup'

const REACTIONS = [{ emoji: '👍', count: 2, label: 'Thumbs up' }]

const order = (a: HTMLElement, b: HTMLElement) =>
  a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING

describe('Bubble reactionsPlacement', () => {
  it('keeps reactions under the bubble on the sender side by default', () => {
    render(<Bubble reactions={REACTIONS}>Hello</Bubble>)
    const chips = screen.getByTestId('bubble-reactions')
    expect(chips).toHaveClass('-mt-2.5', 'justify-start')
    expect(order(screen.getByText('Hello'), chips)).toBeTruthy()
  })

  it('pins bottom reactions to the right edge', () => {
    render(
      <Bubble reactions={REACTIONS} reactionsPlacement="bottom-right">
        Hello
      </Bubble>
    )
    expect(screen.getByTestId('bubble-reactions')).toHaveClass('self-end')
  })

  it('places top reactions between the name and the bubble', () => {
    render(
      <Bubble
        name="Amara Okafor"
        time="9:36 AM"
        timePlacement="top-right"
        reactions={REACTIONS}
        reactionsPlacement="top-right"
      >
        Hello
      </Bubble>
    )
    const chips = screen.getByTestId('bubble-reactions')
    const header = screen.getByTestId('bubble-header')
    expect(chips).toHaveClass('-mb-2.5', 'self-end')
    expect(header).not.toContainElement(chips)
    expect(order(header, chips)).toBeTruthy()
    expect(order(chips, screen.getByText('Hello'))).toBeTruthy()
  })

  it('does not overlap the bubble when the time sits inside it', () => {
    render(
      <Bubble
        side="end"
        time="9:36 AM"
        timePlacement="inside"
        reactions={REACTIONS}
      >
        Hello
      </Bubble>
    )
    expect(screen.getByTestId('bubble-reactions')).not.toHaveClass('-mt-2.5')
  })

  it('still overlaps the top edge when the time sits inside the bubble', () => {
    render(
      <Bubble
        time="9:36 AM"
        timePlacement="inside"
        reactions={REACTIONS}
        reactionsPlacement="top-left"
      >
        Hello
      </Bubble>
    )
    expect(screen.getByTestId('bubble-reactions')).toHaveClass('-mb-2.5')
  })

  it('moves corner actions away from reactions on the same corner', () => {
    render(
      <Bubble
        reactions={REACTIONS}
        reactionsPlacement="top-right"
        actionsPlacement="top-right"
        actions={<button type="button">Reply</button>}
      >
        Hello
      </Bubble>
    )
    expect(screen.getByTestId('bubble-corner-actions')).toHaveClass('left-2')
  })

  it('keeps corner actions in place without reactions', () => {
    render(
      <Bubble
        actionsPlacement="bottom-left"
        actions={<button type="button">Reply</button>}
      >
        Hello
      </Bubble>
    )
    expect(screen.getByTestId('bubble-corner-actions')).toHaveClass('left-2')
  })

  it('takes the placement from the group', () => {
    render(
      <BubbleGroup reactionsPlacement="top-left">
        <Bubble reactions={REACTIONS}>Hello</Bubble>
      </BubbleGroup>
    )
    expect(screen.getByTestId('bubble-reactions')).toHaveClass('-mb-2.5')
  })
})
