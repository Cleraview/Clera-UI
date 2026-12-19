import { render } from '@testing-library/react'
import { CheckboxGroup } from '@/components/form/checkbox'
import { axe } from '@/test-utils/axe'

describe('components/form/checkbox accessibility', () => {
  it('has no violations for a checkbox group', async () => {
    const { container } = render(
      <CheckboxGroup
        aria-label="Notifications"
        options={[
          { label: 'Email', value: 'email' },
          { label: 'SMS', value: 'sms' },
        ]}
        value={['email']}
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
