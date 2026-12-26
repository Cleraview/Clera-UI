import { render, screen } from '@testing-library/react'
import { Select } from '@/components/form/select'
import { axe } from '@test-utils/axe'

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

  const options = [
    { label: 'Team', value: 'team' },
    { label: 'Business', value: 'business' },
  ]

  it('takes its name from aria-label when there is no visible label', async () => {
    const { container } = render(
      <Select label="" aria-label="Plan" options={options} />
    )
    expect(screen.getByRole('combobox', { name: 'Plan' })).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('keeps its label as the name when disabled', () => {
    render(<Select label="Plan" options={options} disabled />)
    expect(screen.getByRole('combobox', { name: 'Plan' })).toBeDisabled()
    expect(screen.queryByText('Disabled')).not.toBeInTheDocument()
  })

  it('passes required, error and description to the trigger', () => {
    render(
      <Select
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

  it('has no violations for a pill select', async () => {
    const { container } = render(
      <Select label="Plan" options={options} value="team" rounded="full" />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
