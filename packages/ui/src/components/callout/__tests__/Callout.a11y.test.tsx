import { render, screen } from '@testing-library/react'
import { Callout } from '@/components/callout'
import { axe } from '@test-utils/axe'

describe('components/callout accessibility', () => {
  it('has no violations for a titled callout with an action', async () => {
    const { container } = render(
      <Callout
        title="Invoice sent"
        description="We emailed the invoice to billing."
        action={<button type="button">Undo</button>}
        closable
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('stays quiet unless it is told to announce itself', () => {
    const { rerender } = render(
      <Callout variant="destructive" title="Payment failed" />
    )
    expect(screen.queryByRole('alert')).toBeNull()
    rerender(
      <Callout role="alert" variant="destructive" title="Payment failed" />
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Payment failed')
  })

  it('names the close button and keeps it reachable', async () => {
    const { container } = render(
      <Callout
        variant="warning"
        title="Storage almost full"
        closable={{ label: 'Dismiss storage warning' }}
      />
    )
    const close = screen.getByRole('button', {
      name: 'Dismiss storage warning',
    })
    expect(close).toHaveAttribute('type', 'button')
    expect(close).toHaveClass('min-h-6', 'min-w-6')
    expect(await axe(container)).toHaveNoViolations()
  })

  it('exposes a labelled icon as an image', async () => {
    const { container } = render(
      <Callout
        variant="warning"
        iconLabel="Warning"
        title="Card expires soon"
      />
    )
    expect(screen.getByRole('img', { name: 'Warning' })).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it.each([
    'info',
    'success',
    'warning',
    'destructive',
    'primary',
    'light',
    'outlineInfo',
    'outlineSuccess',
    'outlineWarning',
    'outlineDestructive',
    'outlinePrimary',
    'outlineLight',
  ] as const)('has no violations for the %s variant', async variant => {
    const { container } = render(
      <Callout
        variant={variant}
        title="Message"
        description="Detail"
        closable
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('names the collapse toggle and ties it to the details', async () => {
    const { container } = render(
      <Callout
        title="3 uploads failed"
        description="Check the files and try again."
        collapsible
        closable
      />
    )
    const toggle = screen.getByRole('button', { name: 'Hide details' })
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveClass('min-h-6', 'min-w-6')
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations when collapsed', async () => {
    const { container } = render(
      <Callout
        title="3 uploads failed"
        description="Check the files and try again."
        action={<button type="button">Retry</button>}
        actionPlacement="bottom"
        collapsible
        defaultExpanded={false}
      />
    )
    expect(screen.queryByRole('button', { name: 'Retry' })).toBeNull()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with folded details', async () => {
    const { container } = render(
      <Callout
        variant="outlineWarning"
        title="Configuration changes detected"
        description="Review the changes before they take effect."
        details={
          <ul>
            <li>Rate limits modified</li>
          </ul>
        }
        collapsible
        defaultExpanded={false}
      />
    )
    expect(
      screen.getByRole('button', { name: 'Show details' })
    ).toHaveAttribute('aria-expanded', 'false')
    expect(await axe(container)).toHaveNoViolations()
  })
})
