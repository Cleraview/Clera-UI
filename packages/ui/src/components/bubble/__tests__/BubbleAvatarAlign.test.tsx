import { render, screen } from '@testing-library/react'
import { Bubble } from '../Bubble'
import { BubbleGroup } from '../BubbleGroup'

const avatar = <span data-testid="avatar" />

const renderGroup = (avatarAlign?: 'bottom' | 'bubble' | 'top') =>
  render(
    <BubbleGroup avatar={avatar} avatarAlign={avatarAlign} tail>
      <Bubble>First</Bubble>
      <Bubble>Middle</Bubble>
      <Bubble time="9:41">Last</Bubble>
    </BubbleGroup>
  )

const bodyOf = (text: string) =>
  screen.getByText(text).closest('[class*="rounded-2xl"]') as HTMLElement

describe('Bubble avatarAlign', () => {
  it('keeps the avatar at the bottom of the message by default', () => {
    renderGroup()
    expect(
      screen.queryByTestId('bubble-floating-avatar')
    ).not.toBeInTheDocument()
    const slots = screen.getAllByTestId('avatar').map(el => el.parentElement)
    expect(slots[2]).not.toHaveClass('invisible')
    expect(screen.getByTestId('bubble-tail')).toHaveAttribute(
      'data-placement',
      'bottom'
    )
  })

  it('centers the avatar on the last bubble with the tail pointing from the middle', () => {
    renderGroup('bubble')
    const floating = screen.getAllByTestId('bubble-floating-avatar')
    expect(floating).toHaveLength(1)
    expect(floating[0]).toHaveClass('top-1/2', '-translate-y-1/2')
    expect(bodyOf('Last').parentElement).toContainElement(floating[0])
    const tail = screen.getByTestId('bubble-tail')
    expect(tail).toHaveAttribute('data-placement', 'center')
    expect(tail).toHaveClass('top-1/2', '-translate-y-1/2')
    expect(bodyOf('Last')).toContainElement(tail)
    expect(bodyOf('Last')).not.toHaveClass('rounded-bl-none')
    const slots = screen
      .getAllByTestId('avatar')
      .map(el => el.parentElement)
      .filter(
        el => el?.getAttribute('data-testid') !== 'bubble-floating-avatar'
      )
    slots.forEach(slot => expect(slot).toHaveClass('invisible'))
  })

  it('moves the avatar and tail to the top of the first bubble', () => {
    renderGroup('top')
    const floating = screen.getByTestId('bubble-floating-avatar')
    expect(floating).toHaveClass('top-0')
    expect(bodyOf('First').parentElement).toContainElement(floating)
    const tail = screen.getByTestId('bubble-tail')
    expect(tail).toHaveAttribute('data-placement', 'top')
    expect(bodyOf('First')).toContainElement(tail)
    expect(bodyOf('First')).toHaveClass('rounded-tl-none')
    expect(bodyOf('Last')).not.toHaveClass('rounded-bl-none')
  })

  it('lets a single bubble override the group alignment', () => {
    render(
      <BubbleGroup avatar={avatar} avatarAlign="top">
        <Bubble avatarAlign="bubble">Only</Bubble>
      </BubbleGroup>
    )
    expect(screen.getByTestId('bubble-floating-avatar')).toHaveClass('top-1/2')
  })

  it('places the tail on top without an avatar too', () => {
    render(
      <Bubble avatarAlign="top" tail>
        Hi
      </Bubble>
    )
    expect(
      screen.queryByTestId('bubble-floating-avatar')
    ).not.toBeInTheDocument()
    expect(screen.getByTestId('bubble-tail')).toHaveAttribute(
      'data-placement',
      'top'
    )
  })
})
