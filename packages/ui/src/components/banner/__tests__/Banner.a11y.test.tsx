import { render, screen } from '@testing-library/react'
import { Banner } from '@/components/banner'
import { axe } from '@test-utils/axe'

describe('components/banner accessibility', () => {
  it('has no violations for a titled banner with an action', async () => {
    const { container } = render(
      <Banner
        title="Invoice sent"
        description="We emailed the invoice to billing."
        action={<button type="button">Undo</button>}
        closable
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('announces urgent variants as an alert', () => {
    render(<Banner variant="destructive" title="Payment failed" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Payment failed')
  })

  it('announces other variants as a status', () => {
    render(<Banner variant="success" title="Draft saved" />)
    expect(screen.getByRole('status')).toHaveTextContent('Draft saved')
  })

  it('renders a standing notice as a named region', async () => {
    const { container } = render(
      <Banner
        fullWidth
        role="region"
        aria-label="Announcement"
        variant="secondary"
        align="center"
        layout="inline"
        title="Under development"
        description="Components may change before the first stable release."
      />
    )
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(
      screen.getByRole('region', { name: 'Announcement' })
    ).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('names the close button and keeps it reachable', async () => {
    const { container } = render(
      <Banner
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
      <Banner variant="warning" iconLabel="Warning" title="Card expires soon" />
    )
    expect(screen.getByRole('img', { name: 'Warning' })).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it.each([
    'primary',
    'secondary',
    'success',
    'info',
    'warning',
    'destructive',
    'outlinePrimary',
    'outlineDestructive',
    'light',
    'ghost',
    'subtlePrimary',
    'subtleSuccess',
    'subtleInfo',
    'subtleWarning',
    'subtleDestructive',
  ] as const)('has no violations for the %s variant', async variant => {
    const { container } = render(
      <Banner variant={variant} title="Message" description="Detail" closable />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('names the collapse toggle and ties it to the details', async () => {
    const { container } = render(
      <Banner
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
      <Banner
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
      <Banner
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
