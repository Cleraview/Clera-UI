import { fireEvent, render, screen } from '@testing-library/react'
import Calendar from '@/components/form/calendar'
import { axe } from '@test-utils/axe'

describe('components/form/calendar accessibility', () => {
  it('names the date field from its label', async () => {
    const { container } = render(<Calendar label="Due date" />)
    const field = screen.getByRole('combobox', { name: 'Due date' })
    expect(field).toHaveAttribute('aria-haspopup', 'dialog')
    expect(field).toHaveAttribute('aria-expanded', 'false')
    expect(await axe(container)).toHaveNoViolations()
  })

  it('opens a named dialog from the keyboard', async () => {
    render(<Calendar label="Due date" />)
    const field = screen.getByRole('combobox', { name: 'Due date' })
    fireEvent.keyDown(field, { key: 'Enter' })
    expect(field).toHaveAttribute('aria-expanded', 'true')
    expect(
      await screen.findByRole('dialog', { name: 'Choose Due date' })
    ).toBeInTheDocument()
    expect(await axe(document.body)).toHaveNoViolations()
  }, 20_000)

  it('stays closed when disabled', () => {
    render(<Calendar label="Due date" disabled />)
    const field = screen.getByRole('combobox', { name: 'Due date' })
    fireEvent.keyDown(field, { key: 'Enter' })
    expect(field).toBeDisabled()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('passes required, error and description to the field', () => {
    render(
      <Calendar
        label="Due date"
        required
        hasError
        aria-describedby="due-error"
      />
    )
    const field = screen.getByRole('combobox', { name: 'Due date' })
    expect(field).toBeRequired()
    expect(field).toHaveAttribute('aria-invalid', 'true')
    expect(field).toHaveAttribute('aria-describedby', 'due-error')
  })

  it('has no violations as a pill and rounds its border', async () => {
    const { container } = render(<Calendar label="Due date" rounded="full" />)
    expect(container.querySelector('fieldset')).toHaveClass('rounded-full')
    expect(await axe(container)).toHaveNoViolations()
  })
})
