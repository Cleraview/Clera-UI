import { useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { ClassNameInput } from '../ClassNameInput'

const renderInput = (value: string) =>
  render(
    <ClassNameInput
      id="classes"
      label="className"
      value={value}
      onChange={jest.fn()}
    />
  )

describe('ClassNameInput underlines', () => {
  it('underlines only the invalid classes', () => {
    renderInput('p-4 m-2; flex')
    const underlines = screen.getByTestId('class-underlines')
    expect(underlines).toHaveTextContent('p-4 m-2; flex')
    expect(underlines.querySelectorAll('[data-status="invalid"]')).toHaveLength(
      1
    )
    expect(
      underlines.querySelector('[data-status="invalid"]')
    ).toHaveTextContent('m-2;')
  })

  it('hides the underline layer from assistive tech', () => {
    renderInput('p-4;')
    expect(
      screen.getByTestId('class-underlines').parentElement
    ).toHaveAttribute('aria-hidden', 'true')
  })

  it('draws nothing when every class is valid', () => {
    renderInput('p-4 m-2 flex')
    expect(screen.queryByTestId('class-underlines')).not.toBeInTheDocument()
  })
})

const ControlledInput = ({
  onChange,
}: {
  onChange: (value: string) => void
}) => {
  const [value, setValue] = useState('')
  return (
    <ClassNameInput
      id="classes"
      label="className"
      value={value}
      onChange={next => {
        setValue(next)
        onChange(next)
      }}
    />
  )
}

describe('ClassNameInput suggestions', () => {
  it('inserts the real class for a short token alias', async () => {
    const onChange = jest.fn()
    render(<ControlledInput onChange={onChange} />)
    const input = screen.getByRole('combobox', { name: 'className' })
    input.focus()
    fireEvent.change(input, { target: { value: 'decoration-ds-destr' } })
    fireEvent.keyUp(input, { key: 'r' })
    const option = await screen.findByRole('option', {
      name: 'decoration-(--text-color-ds-destructive)',
    })
    expect(option).toBeInTheDocument()
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onChange).toHaveBeenLastCalledWith(
      'decoration-(--text-color-ds-destructive)'
    )
  })
})

describe('ClassNameInput unknown classes', () => {
  it('warns about well formed classes that do not exist', async () => {
    renderInput('p-4 decoration-ds-destructive')
    const warning = await screen.findByText(
      '"decoration-ds-destructive" is not a known class'
    )
    expect(
      screen.getByRole('combobox', { name: 'className' })
    ).toHaveAccessibleDescription(warning.textContent ?? '')
    const underlines = screen.getByTestId('class-underlines')
    expect(
      underlines.querySelector('[data-status="unknown"]')
    ).toHaveTextContent('decoration-ds-destructive')
  })

  it('keeps the error description next to the warning', async () => {
    render(
      <>
        <ClassNameInput
          id="classes"
          label="className"
          value="m-2; flexx"
          errorId="classes-error"
          onChange={jest.fn()}
        />
        <p id="classes-error">Fix the class list</p>
      </>
    )
    await screen.findByText('"flexx" is not a known class')
    expect(
      screen.getByRole('combobox', { name: 'className' })
    ).toHaveAccessibleDescription(
      'Fix the class list "flexx" is not a known class'
    )
  })

  it('shows no warning when every class is known', async () => {
    renderInput('p-4 hover:bg-ds-neutral')
    await screen.findByRole('combobox', { name: 'className' })
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(screen.queryByText(/is not a known class/)).not.toBeInTheDocument()
  })
})

describe('ClassNameInput typing an unknown class', () => {
  it('does not flash the warning while the last class is edited', async () => {
    render(<ControlledInput onChange={jest.fn()} />)
    const input = screen.getByRole('combobox', { name: 'className' })
    input.focus()
    fireEvent.change(input, { target: { value: 'sddsd' } })
    fireEvent.change(input, { target: { value: 'sdds' } })
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(screen.queryByText(/is not a known class/)).not.toBeInTheDocument()

    fireEvent.change(input, { target: { value: 'sdds ' } })
    expect(
      await screen.findByText('"sdds" is not a known class')
    ).toBeInTheDocument()
  })
})
