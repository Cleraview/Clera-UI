import { render, screen } from '@testing-library/react'
import { ComboBox } from '@/components/form/combobox'
import { axe } from '@test-utils/axe'

const options = [
  { value: 'starter', label: 'Starter' },
  { value: 'team', label: 'Team' },
]

describe('components/form/combobox accessibility', () => {
  it('has no violations', async () => {
    const { container } = render(<ComboBox label="Plan" options={options} />)
    expect(screen.getByRole('combobox', { name: 'Plan' })).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('passes required, error and description to the trigger', () => {
    render(
      <ComboBox
        label="Plan"
        options={options}
        required
        hasError
        aria-describedby="plan-error"
      />
    )
    const trigger = screen.getByRole('combobox', { name: 'Plan' })
    expect(trigger).toHaveAttribute('aria-required', 'true')
    expect(trigger).toHaveAttribute('aria-invalid', 'true')
    expect(trigger).toHaveAttribute('aria-describedby', 'plan-error')
  })

  it('has no violations as a pill with an error', async () => {
    const { container } = render(
      <ComboBox label="Plan" options={options} rounded="full" hasError />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
