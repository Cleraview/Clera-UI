import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { StatusHint } from '@/components/status-hint'
import { axe } from '@test-utils/axe'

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

describe('components/status-hint accessibility', () => {
  it('has no violations as plain text', async () => {
    const { container } = render(
      <StatusHint variant="success" label="Synced" description="Just now" />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations when open', async () => {
    render(
      <StatusHint label="Beta" title="Still changing" defaultOpen>
        <a href="#feedback">Send feedback</a>
      </StatusHint>
    )
    expect(await axe(document.body)).toHaveNoViolations()
  })

  it('names the button with the label and the description', () => {
    render(
      <StatusHint label="2 errors" description="Fix to publish">
        Add a title.
      </StatusHint>
    )
    const trigger = screen.getByRole('button', {
      name: '2 errors Fix to publish',
    })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')
  })

  it('names the popover with its title', () => {
    render(
      <StatusHint label="Beta" title="Still changing" defaultOpen>
        Expect small changes.
      </StatusHint>
    )
    expect(
      screen.getByRole('dialog', { name: 'Still changing' })
    ).toBeInTheDocument()
  })

  it('names the popover with the label when there is no title', () => {
    render(
      <StatusHint label="Beta" defaultOpen>
        Expect small changes.
      </StatusHint>
    )
    expect(screen.getByRole('dialog', { name: 'Beta' })).toBeInTheDocument()
  })

  it('opens with the keyboard, closes with Escape and returns focus', async () => {
    render(<StatusHint label="Beta">Expect small changes.</StatusHint>)
    const trigger = screen.getByRole('button')
    await userEvent.tab()
    expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('hides the icon and the arrow from screen readers', () => {
    const { container } = render(<StatusHint label="Beta">Details</StatusHint>)
    container
      .querySelectorAll('svg')
      .forEach(svg =>
        expect(svg.closest('[aria-hidden="true"]')).toBeInTheDocument()
      )
  })

  it('is at least 24 pixels tall in both sizes', () => {
    render(
      <>
        <StatusHint size="sm" label="Small">
          Details
        </StatusHint>
        <StatusHint size="md" label="Medium">
          Details
        </StatusHint>
      </>
    )
    expect(screen.getByRole('button', { name: 'Small' })).toHaveClass('min-h-6')
    expect(screen.getByRole('button', { name: 'Medium' })).toHaveClass(
      'min-h-7'
    )
  })

  it('announces changes when it gets role status', () => {
    render(<StatusHint role="status" label="Synced" />)
    expect(screen.getByRole('status')).toHaveTextContent('Synced')
  })
})
