import { render } from '@testing-library/react'
import { Select } from '@/components/form/select'
import { axe } from '@/test-utils/axe'

describe('components/form/select accessibility', () => {
  it('has no violations for a labeled select', async () => {
    const { container } = render(
      <Select
        label="Plan"
        options={[
          { label: 'Team', value: 'team' },
          { label: 'Business', value: 'business' },
        ]}
        value="team"
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
