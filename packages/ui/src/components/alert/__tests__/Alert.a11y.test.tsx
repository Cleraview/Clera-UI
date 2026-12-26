import { render, screen } from '@testing-library/react'
import { Alert } from '@/components/alert'
import { axe } from '@/test-utils/axe'

describe('components/alert accessibility', () => {
  it('has no violations for a titled alert with an action', async () => {
    const { container } = render(
      <Alert
        title="Invoice sent"
        description="We emailed the invoice to billing."
        action={<button type="button">Undo</button>}
        closable
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('announces urgent messages as an alert by default', () => {
    render(<Alert title="Payment failed" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Payment failed')
  })

  it('renders a standing notice as a named region', async () => {
    const { container } = render(
      <Alert
        banner
        role="region"
        aria-label="Announcement"
        variant="secondary"
        align="center"
        layout="inline"
        title="Under development"
        description="Components may change before the first stable release."
      />
    )
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(
      screen.getByRole('region', { name: 'Announcement' })
    ).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('renders a quiet update as a status', () => {
    render(<Alert role="status" title="Draft saved" />)
    expect(screen.getByRole('status')).toHaveTextContent('Draft saved')
  })
})
