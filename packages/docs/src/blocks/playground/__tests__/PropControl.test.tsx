import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PropControl } from '../PropControl'

describe('PropControl', () => {
  it('toggles booleans with our Switch', async () => {
    const onChange = jest.fn()
    render(
      <PropControl
        name="closable"
        kind="boolean"
        argType={{}}
        value={false}
        onChange={onChange}
      />
    )
    await userEvent.click(screen.getByRole('switch'))
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('shows the default option when a radio value is unset', () => {
    render(
      <PropControl
        name="align"
        kind="radio"
        argType={{
          options: ['auto', 'start'],
          table: { defaultValue: { summary: 'auto' } },
        }}
        value={undefined}
        onChange={jest.fn()}
      />
    )
    const [auto, start] = screen.getAllByRole('radio')
    expect(auto).toHaveAttribute('value', 'auto')
    expect(auto).toBeChecked()
    expect(start).not.toBeChecked()
  })

  it('parses numbers and clears them to undefined', () => {
    const onChange = jest.fn()
    const { container } = render(
      <PropControl
        name="size"
        kind="number"
        argType={{}}
        value={2}
        onChange={onChange}
      />
    )
    const input = container.querySelector('input') as HTMLInputElement
    fireEvent.change(input, { target: { value: '4' } })
    expect(onChange).toHaveBeenLastCalledWith(4)
    fireEvent.change(input, { target: { value: '' } })
    expect(onChange).toHaveBeenLastCalledWith(undefined)
  })

  it('commits valid JSON on blur and flags invalid JSON', () => {
    const onChange = jest.fn()
    render(
      <PropControl
        name="data"
        kind="json"
        argType={{}}
        value={{ a: 1 }}
        onChange={onChange}
      />
    )
    const field = screen.getByRole('textbox')
    fireEvent.change(field, { target: { value: '{"a": 2}' } })
    fireEvent.blur(field)
    expect(onChange).toHaveBeenCalledWith({ a: 2 })
    fireEvent.change(field, { target: { value: '{oops' } })
    fireEvent.blur(field)
    expect(screen.getByRole('alert')).toHaveTextContent('Not valid JSON')
  })
})
