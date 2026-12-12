import { createRef, useRef, useState } from 'react'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Popover } from '../Popover'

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

const Basic = (props: Partial<React.ComponentProps<typeof Popover>>) => (
  <Popover trigger={<button type="button">Open</button>} {...props}>
    <button type="button">Inside</button>
  </Popover>
)

describe('Popover', () => {
  it('opens from the trigger and labels the dialog with the title', async () => {
    render(<Basic title="Details" />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Open' }))
    const dialog = await screen.findByRole('dialog', { name: 'Details' })
    expect(dialog).toHaveAttribute('data-state', 'open')
    expect(screen.getByRole('button', { name: 'Open' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
  })

  it('moves focus inside when it opens and back to the trigger on Escape', async () => {
    render(<Basic />)
    const trigger = screen.getByRole('button', { name: 'Open' })
    await userEvent.click(trigger)
    expect(await screen.findByRole('button', { name: 'Inside' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('closes on a click outside', async () => {
    render(
      <>
        <Basic />
        <button type="button">Elsewhere</button>
      </>
    )
    await userEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(await screen.findByRole('dialog')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Elsewhere' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('works as a controlled component', async () => {
    const onOpenChange = jest.fn()
    const Controlled = () => {
      const [open, setOpen] = useState(true)
      return (
        <Basic
          open={open}
          onOpenChange={next => {
            onOpenChange(next)
            setOpen(next)
          }}
        />
      )
    }
    render(<Controlled />)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('positions against an anchor element without a trigger', () => {
    const Anchored = () => {
      const anchor = useRef<HTMLDivElement>(null)
      return (
        <>
          <div ref={anchor}>Anchor</div>
          <Popover open anchor={anchor} side="right" align="start">
            Hello
          </Popover>
        </>
      )
    }
    render(<Anchored />)
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveTextContent('Hello')
    expect(dialog).toHaveAttribute('data-side', 'right')
    expect(dialog).toHaveAttribute('data-align', 'start')
  })

  it('passes attributes and handlers to the content and forwards its ref', async () => {
    const ref = createRef<HTMLDivElement>()
    const onKeyDown = jest.fn()
    render(
      <Basic
        ref={ref}
        defaultOpen
        role="toolbar"
        aria-label="Tools"
        data-testid="custom"
        className="custom-class"
        onKeyDown={onKeyDown}
      />
    )
    const content = screen.getByRole('toolbar', { name: 'Tools' })
    expect(content).toBe(ref.current)
    expect(content).toHaveAttribute('data-testid', 'custom')
    expect(content).toHaveClass('custom-class')
    await act(async () => {
      content.focus()
    })
    await userEvent.keyboard('a')
    expect(onKeyDown).toHaveBeenCalled()
  })

  it('applies padding and radius and can draw an arrow', () => {
    render(<Basic defaultOpen padding="none" radius="full" arrow />)
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveClass('rounded-full')
    expect(dialog).not.toHaveClass('p-space-sm')
    expect(screen.getByTestId('popover-arrow')).toBeInTheDocument()
  })

  it('uses the default padding and radius', () => {
    render(<Basic defaultOpen />)
    expect(screen.getByRole('dialog')).toHaveClass('p-space-sm', 'rounded-xl')
  })

  it('renders in place when portal is off', () => {
    const { container } = render(<Basic defaultOpen portal={false} />)
    expect(container).toContainElement(screen.getByRole('dialog'))
  })

  it('renders into a portal by default', () => {
    const { container } = render(<Basic defaultOpen />)
    expect(container).not.toContainElement(screen.getByRole('dialog'))
  })
})
