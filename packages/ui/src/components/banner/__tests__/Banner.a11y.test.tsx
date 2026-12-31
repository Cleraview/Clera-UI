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
    'light',
  ] as const)('has no violations for the %s variant', async variant => {
    const { container } = render(
      <Banner variant={variant} title="Message" description="Detail" closable />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
