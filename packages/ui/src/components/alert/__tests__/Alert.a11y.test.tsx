import { render } from '@testing-library/react'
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
})
