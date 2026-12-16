import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import '@testing-library/jest-dom'
import { CheckboxGroup } from '../CheckboxGroup'

const options = [
  { label: 'Email', value: 'email' },
  { label: 'SMS', value: 'sms' },
  { label: 'Push', value: 'push', disabled: true },
]

const box = (name: string) =>
  screen.getByText(name).closest('[role=none]')!.querySelector('button')!

describe('components/form/CheckboxGroup', () => {
  it('checks the boxes from a controlled value', () => {
    render(<CheckboxGroup options={options} value={['sms']} />)
    expect(box('Email')).toHaveAttribute('data-state', 'unchecked')
    expect(box('SMS')).toHaveAttribute('data-state', 'checked')
  })

  it('follows changes to the controlled value', () => {
    const { rerender } = render(
      <CheckboxGroup options={options} value={['email']} />
    )
    rerender(<CheckboxGroup options={options} value={['sms']} />)
    expect(box('Email')).toHaveAttribute('data-state', 'unchecked')
    expect(box('SMS')).toHaveAttribute('data-state', 'checked')
  })

  it('keeps a controlled group in sync with the parent state', () => {
    const changes: string[][] = []
    const Controlled = () => {
      const [value, setValue] = useState<string[]>([])
      return (
        <CheckboxGroup
          options={options}
          value={value}
          onChange={next => {
            changes.push(next)
            setValue(next)
          }}
        />
      )
    }
    render(<Controlled />)
    fireEvent.click(box('Email'))
    fireEvent.click(box('SMS'))
    fireEvent.click(box('Email'))
    expect(changes).toEqual([['email'], ['email', 'sms'], ['sms']])
    expect(box('Email')).toHaveAttribute('data-state', 'unchecked')
    expect(box('SMS')).toHaveAttribute('data-state', 'checked')
  })

  it('does not change a controlled group without the parent updating it', () => {
    const onChange = jest.fn()
    render(<CheckboxGroup options={options} value={[]} onChange={onChange} />)
    fireEvent.click(box('Email'))
    expect(onChange).toHaveBeenCalledWith(['email'])
    expect(box('Email')).toHaveAttribute('data-state', 'unchecked')
  })

  it('tracks its own state from defaultValue when uncontrolled', () => {
    const onChange = jest.fn()
    render(
      <CheckboxGroup
        options={options}
        defaultValue={['sms']}
        onChange={onChange}
      />
    )
    expect(box('SMS')).toHaveAttribute('data-state', 'checked')
    fireEvent.click(box('Email'))
    expect(onChange).toHaveBeenLastCalledWith(['sms', 'email'])
    expect(box('Email')).toHaveAttribute('data-state', 'checked')
    fireEvent.click(box('SMS'))
    expect(onChange).toHaveBeenLastCalledWith(['email'])
    expect(box('SMS')).toHaveAttribute('data-state', 'unchecked')
  })

  it('ignores clicks on disabled options', () => {
    const onChange = jest.fn()
    render(<CheckboxGroup options={options} onChange={onChange} />)
    fireEvent.click(box('Push'))
    expect(onChange).not.toHaveBeenCalled()
    expect(box('Push')).toBeDisabled()
  })

  it('passes the name, value and size to each checkbox', () => {
    render(
      <CheckboxGroup
        name="channels"
        options={options}
        defaultValue={['email']}
        inputSize="lg"
      />
    )
    expect(screen.getByRole('group', { name: 'channels' })).toBeInTheDocument()
    expect(box('Email')).toHaveAttribute('value', 'email')
    expect(box('Email')).toHaveClass('size-5')
  })
})
