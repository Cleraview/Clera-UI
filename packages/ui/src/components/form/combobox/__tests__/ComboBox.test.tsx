import { fireEvent, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { AsyncComboBox, ComboBox } from '@/components/form/combobox'

const options = [
  { value: 'starter', label: 'Starter' },
  { value: 'team', label: 'Team' },
]

const open = (name: string) =>
  fireEvent.click(screen.getByRole('combobox', { name }))

const search = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(`Search ${name}`), {
    target: { value },
  })

describe('components/form/ComboBox', () => {
  beforeAll(() => {
    Element.prototype.scrollIntoView = jest.fn()
    global.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  })

  it('shows the default message when a search matches no option', () => {
    render(<ComboBox label="Plan" options={options} />)
    open('Plan')
    expect(screen.queryByText('No results found.')).not.toBeInTheDocument()
    search('Plan', 'enterprise')
    expect(screen.getByText('No results found.')).toBeInTheDocument()
  })

  it('uses a custom empty message', () => {
    render(
      <ComboBox label="Plan" options={options} emptyMessage="No plan matches" />
    )
    open('Plan')
    search('Plan', 'enterprise')
    expect(screen.getByText('No plan matches')).toBeInTheDocument()
  })

  it('hides the empty message while async options load', () => {
    render(
      <AsyncComboBox
        label="City"
        loading
        loadOptions={() => new Promise(() => {})}
      />
    )
    open('City')
    expect(screen.getByText('Loading results...')).toBeInTheDocument()
    expect(screen.queryByText('No results found.')).not.toBeInTheDocument()
  })

  it('rounds the combobox border and surface with the rounded prop', () => {
    const { container } = render(
      <ComboBox label="Plan" options={options} rounded="full" />
    )
    expect(container.querySelector('fieldset')).toHaveClass('rounded-full')
    expect(container.firstElementChild).toHaveClass('rounded-full')
  })

  it('passes the rounded prop through the async combobox', () => {
    const { container } = render(
      <AsyncComboBox
        label="City"
        rounded="md"
        loadOptions={() => new Promise(() => {})}
      />
    )
    expect(container.querySelector('fieldset')).toHaveClass('rounded-md')
  })
})
