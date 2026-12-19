import { render } from '@testing-library/react'
import { Input } from '@/components/form/input'
import { axe } from '@/test-utils/axe'

describe('components/form/input accessibility', () => {
  it('has no violations for a labeled input', async () => {
    const { container } = render(<Input id="email" label="Billing email" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
