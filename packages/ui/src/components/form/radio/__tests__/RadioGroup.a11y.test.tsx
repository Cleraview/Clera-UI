import { render } from '@testing-library/react'
import { RadioGroup } from '@/components/form/radio'
import { axe } from '@/test-utils/axe'

describe('components/form/radio accessibility', () => {
  it('has no violations for a radio group', async () => {
    const { container } = render(
      <RadioGroup
        name="billing"
        aria-label="Billing period"
        options={[
          { label: 'Monthly', value: 'monthly' },
          { label: 'Yearly', value: 'yearly' },
        ]}
        value="monthly"
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
