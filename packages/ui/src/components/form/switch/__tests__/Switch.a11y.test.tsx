import { render } from '@testing-library/react'
import { Switch } from '@/components/form/switch'
import { axe } from '@/test-utils/axe'

describe('components/form/switch accessibility', () => {
  it('has no violations for a named switch', async () => {
    const { container } = render(
      <Switch aria-label="Email me when an invoice is paid" />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
