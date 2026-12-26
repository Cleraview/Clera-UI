import { render, screen } from '@testing-library/react'
import { Select } from '..'

const options = [
  { value: 'info', label: 'Info Icon' },
  { value: 'none', label: 'None' },
]

describe('components/Select', () => {
  it('shows a controlled value that arrives after the first render', () => {
    const { rerender } = render(
      <Select label="Icon" options={options} value="" />
    )
    expect(screen.getByRole('combobox').firstElementChild).toHaveAttribute(
      'data-filled',
      'false'
    )
    rerender(<Select label="Icon" options={options} value="info" />)
    const value = screen.getByRole('combobox').firstElementChild
    expect(value).toHaveAttribute('data-filled', 'true')
    expect(value).toHaveTextContent('Info Icon')
  })

  it('marks a controlled value as empty again when it is cleared', () => {
    const { rerender } = render(
      <Select label="Icon" options={options} value="info" />
    )
    rerender(<Select label="Icon" options={options} value="" />)
    expect(screen.getByRole('combobox').firstElementChild).toHaveAttribute(
      'data-filled',
      'false'
    )
  })

  it('treats a default value as filled when uncontrolled', () => {
    render(<Select label="Icon" options={options} defaultValue="none" />)
    expect(screen.getByRole('combobox').firstElementChild).toHaveAttribute(
      'data-filled',
      'true'
    )
  })

  it('keeps one line of height when it has no label or value', () => {
    render(<Select label="" options={options} />)
    expect(screen.getByRole('combobox')).toHaveClass(
      '[&>span]:inline-block',
      '[&>span]:min-h-[1lh]'
    )
  })

  it('rounds the border and surface with the rounded prop', () => {
    const { container } = render(
      <Select label="Icon" options={options} rounded="full" />
    )
    expect(container.querySelector('fieldset')).toHaveClass('rounded-full')
    expect(container.firstElementChild).toHaveClass('rounded-full')
  })
})
