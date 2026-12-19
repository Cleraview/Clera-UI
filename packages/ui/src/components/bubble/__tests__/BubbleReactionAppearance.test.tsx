import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Bubble } from '../Bubble'
import { BubbleGroup } from '../BubbleGroup'

const chip = () => screen.getByTestId('bubble-reaction')

describe('Bubble reaction appearance', () => {
  it('keeps the default look without a color or variant', () => {
    render(<Bubble reactions={[{ emoji: '👍', count: 2 }]}>Hi</Bubble>)
    expect(chip()).toHaveClass('border-ds-default', 'bg-ds-elevation-surface')
  })

  it('fills a solid chip with the bold color and light text', () => {
    render(
      <Bubble
        reactions={[
          {
            emoji: '❤️',
            icon: <svg data-testid="heart" />,
            color: 'destructive',
            variant: 'solid',
          },
        ]}
      >
        Hi
      </Bubble>
    )
    expect(chip()).toHaveClass('bg-ds-destructive-bold', 'text-ds-inverse')
    expect(chip()).not.toHaveClass('bg-ds-elevation-surface')
    expect(within(chip()).getByTestId('heart')).toBeInTheDocument()
  })

  it('rings a selected solid chip in its color', () => {
    render(
      <Bubble
        reactions={[
          { emoji: '🎉', selected: true, color: 'success', variant: 'solid' },
        ]}
      >
        Hi
      </Bubble>
    )
    expect(chip()).toHaveClass(
      'bg-ds-success-bold',
      'outline-(--border-color-ds-success)'
    )
  })

  it('tints a soft chip and borders it once selected', () => {
    const { rerender } = render(
      <Bubble reactions={[{ emoji: '👍', color: 'info' }]}>Hi</Bubble>
    )
    expect(chip()).toHaveClass('bg-ds-info', 'text-ds-info')
    expect(chip()).not.toHaveClass('border-ds-info')
    rerender(
      <Bubble reactions={[{ emoji: '👍', color: 'info', selected: true }]}>
        Hi
      </Bubble>
    )
    expect(chip()).toHaveClass('border-ds-info')
  })

  it('draws outline and ghost chips', () => {
    const { rerender } = render(
      <Bubble
        reactions={[{ emoji: '👍', color: 'warning', variant: 'outline' }]}
      >
        Hi
      </Bubble>
    )
    expect(chip()).toHaveClass('border-ds-warning', 'text-ds-warning')
    rerender(
      <Bubble reactions={[{ emoji: '👍', variant: 'ghost' }]}>Hi</Bubble>
    )
    expect(chip()).toHaveClass('bg-transparent', 'shadow-none')
  })

  it('applies a reaction className last', () => {
    render(
      <Bubble
        reactions={[
          { emoji: '👍', color: 'info', className: 'rounded-md bg-ds-success' },
        ]}
      >
        Hi
      </Bubble>
    )
    expect(chip()).toHaveClass('rounded-md', 'bg-ds-success')
    expect(chip()).not.toHaveClass('bg-ds-info')
  })

  it('uses reactionsVariant for every chip, the overflow and the summary', () => {
    const many = ['👍', '❤️', '😂', '🎉', '🔥'].map(emoji => ({ emoji }))
    const { rerender } = render(
      <Bubble reactions={many} maxReactions={2} reactionsVariant="ghost">
        Hi
      </Bubble>
    )
    screen
      .getAllByTestId('bubble-reaction')
      .forEach(item => expect(item).toHaveClass('bg-transparent'))
    expect(screen.getByTestId('bubble-reactions-overflow')).toHaveClass(
      'bg-transparent'
    )
    rerender(
      <Bubble
        reactions={many}
        reactionsLayout="summary"
        reactionsVariant="ghost"
      >
        Hi
      </Bubble>
    )
    expect(screen.getByTestId('bubble-reactions-summary')).toHaveClass(
      'bg-transparent'
    )
  })

  it('takes reactionsVariant from a group', () => {
    render(
      <BubbleGroup reactionsVariant="outline">
        <Bubble reactions={[{ emoji: '👍' }]}>Hi</Bubble>
      </BubbleGroup>
    )
    expect(chip()).toHaveClass('border-ds-bold')
  })

  it('styles a reaction added from the picker like its quick reaction', async () => {
    const rect = jest
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockReturnValue({
        x: 100,
        y: 100,
        top: 100,
        left: 100,
        right: 220,
        bottom: 140,
        width: 120,
        height: 40,
        toJSON: () => ({}),
      })
    const width = jest
      .spyOn(document.documentElement, 'clientWidth', 'get')
      .mockReturnValue(1024)
    const height = jest
      .spyOn(document.documentElement, 'clientHeight', 'get')
      .mockReturnValue(768)
    render(
      <Bubble
        defaultReactions={[]}
        quickReactions={[
          {
            emoji: '❤️',
            label: 'Love',
            color: 'destructive',
            variant: 'solid',
          },
        ]}
      >
        Hi
      </Bubble>
    )
    await userEvent.click(screen.getByRole('button', { name: 'Add reaction' }))
    await userEvent.click(screen.getByRole('button', { name: 'Love' }))
    expect(chip()).toHaveClass('bg-ds-destructive-bold')
    rect.mockRestore()
    width.mockRestore()
    height.mockRestore()
  })
})

describe('Bubble reaction tooltip', () => {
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

  it('shows the label and count when nobody is listed', async () => {
    render(
      <Bubble reactions={[{ emoji: '👍', count: 3, label: 'Thumbs up' }]}>
        Hi
      </Bubble>
    )
    await userEvent.hover(chip())
    expect(await screen.findByRole('tooltip')).toHaveTextContent(
      'Thumbs up · 3'
    )
  })

  it('names a reaction after its quick reaction', async () => {
    render(<Bubble reactions={[{ emoji: '❤️', count: 2 }]}>Hi</Bubble>)
    expect(screen.getByRole('img', { name: 'Love, 2' })).toBeInTheDocument()
    await userEvent.hover(chip())
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Love · 2')
  })

  it('lets keyboard users reach a read only chip with a tooltip', () => {
    render(
      <Bubble reactions={[{ emoji: '👍', label: 'Thumbs up' }]}>Hi</Bubble>
    )
    expect(chip()).toHaveAttribute('tabindex', '0')
  })

  it('shows who reacted on a toggle chip', async () => {
    render(
      <Bubble
        defaultReactions={[
          {
            emoji: '👍',
            count: 2,
            label: 'Thumbs up',
            users: [{ name: 'Amara' }, { name: 'Daniela' }],
          },
        ]}
      >
        Hi
      </Bubble>
    )
    await userEvent.hover(chip())
    expect(await screen.findByRole('tooltip')).toHaveTextContent(
      'Amara and Daniela'
    )
  })

  it('stays quiet without a label or people', () => {
    render(<Bubble reactions={[{ emoji: '🦄' }]}>Hi</Bubble>)
    expect(chip()).not.toHaveAttribute('tabindex')
  })

  it('stays quiet when turned off', () => {
    render(
      <Bubble
        reactions={[{ emoji: '🦄', label: 'Unicorn' }]}
        reactionsTooltip={false}
      >
        Hi
      </Bubble>
    )
    expect(chip()).not.toHaveAttribute('tabindex')
  })
})
