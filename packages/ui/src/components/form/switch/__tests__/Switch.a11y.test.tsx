import { render } from '@testing-library/react'
import { Switch } from '@/components/form/switch'
import { axe } from '@/test-utils/axe'

describe('components/form/switch accessibility', () => {
  it('has no violations with an aria-label', async () => {
    const { container } = render(
      <Switch aria-label="Email me when an invoice is paid" />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with a visible label and track text', async () => {
    const { container } = render(
      <Switch label="Sync" checkedChildren="On" unCheckedChildren="Off" />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations when disabled', async () => {
    const { container } = render(<Switch label="Sync" disabled />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
