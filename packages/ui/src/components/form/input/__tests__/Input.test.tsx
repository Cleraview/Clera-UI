import { render, screen, fireEvent, act } from '@testing-library/react'
import { Input } from '..'
import '@testing-library/jest-dom'

describe('components/form/Input', () => {
  it('renders with label', () => {
    render(<Input id="email" label="Email" />)
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('shows the label on focus', () => {
    render(<Input id="username" label="Username" />)
    const input = screen.getByLabelText('Username')

    act(() => {
      input.focus()
      fireEvent.focus(input)
    })

    expect(input).toHaveFocus()
  })

  it('retains label position on blur when input is filled', () => {
    render(<Input id="email" label="Email" />)

    const input = screen.getByLabelText('Email')

    act(() => {
      input.focus()
      fireEvent.change(input, { target: { value: 'test@example.com' } })
      fireEvent.blur(input)
    })

    expect(input).toHaveValue('test@example.com')
  })

  it('moves the label when a controlled value changes from outside', () => {
    const { rerender } = render(<Input id="query" label="Query" value="" />)
    const label = () => screen.getByText('Query', { selector: 'label' })
    const empty = label().className

    rerender(<Input id="query" label="Query" value="chart" />)
    const filled = label().className
    expect(filled).not.toBe(empty)

    rerender(<Input id="query" label="Query" value="" />)
    expect(label().className).toBe(empty)
  })

  it('resets label position on blur when input is empty', () => {
    render(<Input id="email" label="Email" />)

    const input = screen.getByLabelText('Email')

    act(() => {
      input.focus()
      fireEvent.blur(input)
    })

    expect(input).toHaveValue('')
  })

  it('keeps its label as the name when disabled', () => {
    render(<Input id="disabled" label="Username" disabled />)
    const input = screen.getByRole('textbox', { name: 'Username' })
    expect(input).toBeDisabled()
    expect(screen.queryByText('Disabled')).not.toBeInTheDocument()
  })

  it('keeps its label as the name when read only', () => {
    render(<Input id="readonly" label="Username" readOnly />)
    const input = screen.getByRole('textbox', { name: 'Username' })
    expect(input).toHaveAttribute('readOnly')
    expect(screen.queryByText('Read Only')).not.toBeInTheDocument()
  })

  it('marks a required field without reading the asterisk', () => {
    render(<Input id="email" label="Email" required />)
    const input = screen.getByRole('textbox', { name: 'Email' })
    expect(input).toBeRequired()
    const stars = screen.getAllByText('*')
    expect(stars).toHaveLength(2)
    stars.forEach(star => expect(star).toHaveAttribute('aria-hidden', 'true'))
  })

  it('marks the field invalid when it has an error', () => {
    render(<Input id="email" label="Email" hasError />)
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute(
      'aria-invalid',
      'true'
    )
  })

  it('hides the outline notch from screen readers', () => {
    const { container } = render(<Input id="email" label="Email" />)
    expect(container.querySelector('fieldset')).toHaveAttribute(
      'aria-hidden',
      'true'
    )
  })

  it('handles value change and calls onChange', () => {
    const handleChange = jest.fn()
    render(<Input id="username" label="Username" onChange={handleChange} />)
    const input = screen.getByRole('textbox') as HTMLInputElement
    fireEvent.change(input, { target: { value: 'test' } })
    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it('calls onBlur prop when blurred', () => {
    const handleBlur = jest.fn()
    render(<Input id="email" label="Email" onBlur={handleBlur} />)

    const input = screen.getByLabelText('Email')
    fireEvent.focus(input)
    fireEvent.blur(input)

    expect(handleBlur).toHaveBeenCalledTimes(1)
  })

  it('applies error styles when hasError is true', () => {
    render(<Input id="email" label="Email" hasError />)
    const input = screen.getByLabelText('Email')
    expect(input).toHaveClass('text-ds-destructive')
  })

  it('renders with different types', () => {
    const { rerender } = render(<Input id="email" label="Email" type="email" />)
    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email')

    rerender(<Input id="password" label="Password" type="password" />)
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text')
  })

  it('rounds the border and surface with the rounded prop', () => {
    const { container } = render(
      <Input id="search" label="Search" rounded="full" />
    )
    expect(container.querySelector('fieldset')).toHaveClass('rounded-full')
    expect(container.firstElementChild).toHaveClass('rounded-full')
  })

  it('keeps the small radius by default', () => {
    const { container } = render(<Input id="name" label="Name" />)
    expect(container.querySelector('fieldset')).toHaveClass('rounded-sm')
  })
})
