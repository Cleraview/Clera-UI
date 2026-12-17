import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Radio, RadioGroup } from '..'

const options = [
  { value: 'side', label: 'Side' },
  { value: 'bottom', label: 'Bottom' },
]

describe('components/RadioGroup', () => {
  it('names each radio by its label and the group by aria-label', () => {
    render(
      <RadioGroup
        name="placement"
        aria-label="Action placement"
        options={options}
        value="side"
      />
    )
    expect(
      screen.getByRole('radiogroup', { name: 'Action placement' })
    ).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Side' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Bottom' })).not.toBeChecked()
  })

  it('selects an option once when its label is clicked', async () => {
    const onChange = jest.fn()
    render(
      <RadioGroup
        name="placement"
        options={options}
        value="side"
        onChange={onChange}
      />
    )
    await userEvent.click(screen.getByText('Bottom'))
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('bottom')
  })

  it('keeps a standalone Radio usable by its label', async () => {
    const onChange = jest.fn()
    render(<Radio name="solo" value="yes" label="Yes" onChange={onChange} />)
    await userEvent.click(screen.getByText('Yes'))
    expect(screen.getByRole('radio', { name: 'Yes' })).toBeChecked()
    expect(onChange).toHaveBeenCalledTimes(1)
  })
})
