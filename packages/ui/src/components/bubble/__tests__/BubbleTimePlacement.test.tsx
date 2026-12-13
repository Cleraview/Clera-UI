import { render, screen, within } from '@testing-library/react'
import { Bubble } from '../Bubble'
import { BubbleGroup } from '../BubbleGroup'

describe('Bubble timePlacement', () => {
  it('keeps the time under the bubble by default', () => {
    render(
      <Bubble name="Amara Okafor" time="9:36 AM">
        Hello
      </Bubble>
    )
    expect(screen.queryByTestId('bubble-header')).not.toBeInTheDocument()
    expect(screen.getByTestId('bubble-time')).toHaveTextContent('9:36 AM')
  })

  it('pins the bottom time to the right edge', () => {
    render(
      <Bubble time="9:36 AM" timePlacement="bottom-right">
        Hello
      </Bubble>
    )
    expect(screen.getByTestId('bubble-time').parentElement).toHaveClass(
      'self-end'
    )
  })

  it('shows the time inline with the name', () => {
    render(
      <Bubble name="Amara Okafor" time="9:36 AM" timePlacement="name">
        Hello
      </Bubble>
    )
    const header = screen.getByTestId('bubble-header')
    expect(header).toHaveTextContent('Amara Okafor·9:36 AM')
    expect(header).toHaveClass('justify-start')
  })

  it('turns top-left into the inline layout when the name is on the left', () => {
    render(
      <Bubble name="Amara Okafor" time="9:36 AM" timePlacement="top-left">
        Hello
      </Bubble>
    )
    expect(screen.getByTestId('bubble-header')).toHaveTextContent(
      'Amara Okafor·9:36 AM'
    )
  })

  it('splits the name and time across the header for top-right', () => {
    render(
      <Bubble name="Amara Okafor" time="9:36 AM" timePlacement="top-right">
        Hello
      </Bubble>
    )
    const header = screen.getByTestId('bubble-header')
    expect(header).toHaveClass('justify-between')
    expect(header).not.toHaveTextContent('·')
    expect(header.lastElementChild).toBe(screen.getByTestId('bubble-time'))
  })

  it('puts the time first when it is on the left of a name on the right', () => {
    render(
      <Bubble side="end" name="Me" time="9:36 AM" timePlacement="top-left">
        Hello
      </Bubble>
    )
    const header = screen.getByTestId('bubble-header')
    expect(header.firstElementChild).toBe(screen.getByTestId('bubble-time'))
  })

  it('shows a top time alone when there is no name', () => {
    render(
      <Bubble time="9:36 AM" timePlacement="top-right">
        Hello
      </Bubble>
    )
    const header = screen.getByTestId('bubble-header')
    expect(header).toHaveClass('justify-end')
    expect(header).toHaveTextContent('9:36 AM')
  })

  it('shows top times on the first message of a run and bottom times on the last', () => {
    const { rerender } = render(
      <BubbleGroup name="Amara Okafor" timePlacement="name">
        <Bubble time="9:36 AM">First</Bubble>
        <Bubble time="9:37 AM">Last</Bubble>
      </BubbleGroup>
    )
    expect(screen.getAllByTestId('bubble-time')).toHaveLength(1)
    expect(screen.getByTestId('bubble-time')).toHaveTextContent('9:36 AM')

    rerender(
      <BubbleGroup name="Amara Okafor">
        <Bubble time="9:36 AM">First</Bubble>
        <Bubble time="9:37 AM">Last</Bubble>
      </BubbleGroup>
    )
    expect(screen.getAllByTestId('bubble-time')).toHaveLength(1)
    expect(screen.getByTestId('bubble-time')).toHaveTextContent('9:37 AM')
  })

  it('puts the time and status inside every bubble that has a time', () => {
    render(
      <BubbleGroup side="end" timePlacement="inside">
        <Bubble time="9:36 AM">First</Bubble>
        <Bubble time="9:37 AM" status="read">
          Last
        </Bubble>
      </BubbleGroup>
    )
    const metas = screen.getAllByTestId('bubble-inside-meta')
    expect(metas).toHaveLength(2)
    expect(within(metas[1]).getByTestId('bubble-status')).toBeInTheDocument()
    expect(metas[1].parentElement).toHaveClass('flow-root')
  })

  it('moves the status next to a top time', () => {
    render(
      <Bubble side="end" time="9:36 AM" status="read" timePlacement="top-right">
        Hello
      </Bubble>
    )
    expect(
      within(screen.getByTestId('bubble-header')).getByTestId('bubble-status')
    ).toBeInTheDocument()
  })

  it('keeps a failed status and retry under the bubble', () => {
    render(
      <Bubble
        side="end"
        time="9:36 AM"
        status="error"
        timePlacement="inside"
        onRetry={() => {}}
      >
        Hello
      </Bubble>
    )
    const meta = screen.getByTestId('bubble-inside-meta')
    expect(within(meta).queryByTestId('bubble-status')).not.toBeInTheDocument()
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument()
  })

  it('does not put the time inside a typing bubble', () => {
    render(<Bubble typing time="9:36 AM" timePlacement="inside" />)
    expect(screen.queryByTestId('bubble-inside-meta')).not.toBeInTheDocument()
  })
})
