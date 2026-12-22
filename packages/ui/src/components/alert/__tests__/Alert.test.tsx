import { fireEvent, render, screen } from '@testing-library/react'
import { Alert } from '..'

const slot = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-slot="${name}"]`) as HTMLElement

describe('components/Alert', () => {
  it('centers the icon, action and close button when only a title is set', () => {
    const { container } = render(
      <Alert
        title="Saved"
        icon={<svg />}
        action={<button>Undo</button>}
        closable
      />
    )
    expect(slot(container, 'icon')).toHaveClass('self-center')
    expect(slot(container, 'action')).toHaveClass('self-center')
    expect(slot(container, 'close')).toHaveClass('self-center')
  })

  it('centers slots when only a description is set', () => {
    const { container } = render(
      <Alert title="" description="Only text" icon={<svg />} closable />
    )
    expect(slot(container, 'title')).toBeNull()
    expect(slot(container, 'icon')).toHaveClass('self-center')
    expect(slot(container, 'close')).toHaveClass('self-center')
  })

  it('aligns slots to the start when title and description are set', () => {
    const { container } = render(
      <Alert
        title="Heads up"
        description="More detail"
        icon={<svg />}
        action={<button>Fix</button>}
        closable
      />
    )
    expect(slot(container, 'icon')).toHaveClass('self-start')
    expect(slot(container, 'action')).toHaveClass('self-start')
    expect(slot(container, 'close')).toHaveClass('self-start')
  })

  it('respects explicit leadingAlign and actionAlign', () => {
    const { container } = render(
      <Alert
        title="Heads up"
        description="More detail"
        icon={<svg />}
        leadingAlign="center"
        action={<button>Fix</button>}
        actionAlign="end"
      />
    )
    expect(slot(container, 'icon')).toHaveClass('self-center')
    expect(slot(container, 'action')).toHaveClass('self-end')
  })

  it('renders leading content instead of the icon', () => {
    const { container } = render(
      <Alert
        title="New comment"
        icon={<svg data-testid="icon" />}
        leading={<img alt="Avatar" src="/a.png" />}
      />
    )
    expect(screen.getByAltText('Avatar')).toBeInTheDocument()
    expect(screen.queryByTestId('icon')).toBeNull()
    expect(slot(container, 'leading')).not.toHaveAttribute('aria-hidden')
  })

  it('places the action below the text and aligns slots to the start', () => {
    const { container } = render(
      <Alert
        title="Update ready"
        icon={<svg />}
        action={<button>Restart</button>}
        actionPlacement="bottom"
        closable
      />
    )
    expect(slot(container, 'content')).toContainElement(
      screen.getByRole('button', { name: 'Restart' })
    )
    expect(slot(container, 'icon')).toHaveClass('self-start')
    expect(slot(container, 'close')).toHaveClass('self-start')
  })

  it('stacks side actions vertically and aligns slots to the start', () => {
    const { container } = render(
      <Alert
        title="Payment failed"
        icon={<svg />}
        action={<button>Update</button>}
        actionDirection="vertical"
      />
    )
    expect(slot(container, 'action')).toHaveClass('flex-col')
    expect(slot(container, 'icon')).toHaveClass('self-start')
  })

  it('stacks bottom actions vertically', () => {
    const { container } = render(
      <Alert
        title="Invite"
        action={<button>Send</button>}
        actionPlacement="bottom"
        actionDirection="vertical"
      />
    )
    expect(slot(container, 'action')).toHaveClass('flex-col')
    expect(slot(container, 'content')).toContainElement(
      slot(container, 'action')
    )
  })

  it('truncates the title by default and exposes the full text', () => {
    const { container } = render(
      <Alert title="A very long title" description="Wraps freely" />
    )
    expect(slot(container, 'title')).toHaveClass('truncate')
    expect(slot(container, 'title')).toHaveAttribute(
      'title',
      'A very long title'
    )
    expect(slot(container, 'description')).not.toHaveClass('truncate')
    expect(slot(container, 'content')).toHaveClass('min-w-0')
  })

  it('lets the title wrap when truncate is false', () => {
    const { container } = render(<Alert title="Wraps" truncate={false} />)
    expect(slot(container, 'title')).not.toHaveClass('truncate')
    expect(slot(container, 'title')).not.toHaveAttribute('title')
  })

  it('sets a min width unless it is a banner', () => {
    const { rerender } = render(<Alert title="Saved" />)
    expect(screen.getByRole('alert')).toHaveClass('min-w-64')
    rerender(<Alert title="Saved" banner />)
    expect(screen.getByRole('alert')).not.toHaveClass('min-w-64')
  })

  it('hides itself and calls onClose when closed', () => {
    const onClose = jest.fn()
    render(<Alert title="Bye" closable onClose={onClose} />)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalled()
    expect(screen.queryByRole('alert')).toBeNull()
  })
})

describe('Alert layout', () => {
  it('puts the title and description on one row with layout inline', () => {
    const { container } = render(
      <Alert title="Heads up" description="Read this" layout="inline" />
    )
    expect(container.querySelector('[data-slot="content"]')).toHaveClass(
      'flex-row'
    )
  })

  it('centers the content with align center', () => {
    const { container } = render(
      <Alert title="Heads up" align="center" banner />
    )
    expect(container.firstChild).toHaveClass('justify-center')
    expect(container.querySelector('[data-slot="content"]')).toHaveClass(
      'text-center'
    )
  })

  it('stacks the title and description by default', () => {
    const { container } = render(
      <Alert title="Heads up" description="Read this" />
    )
    expect(container.querySelector('[data-slot="content"]')).toHaveClass(
      'flex-col'
    )
  })
})
