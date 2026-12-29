import { act, fireEvent, render, screen } from '@testing-library/react'
import {
  DRAFT_DELAY_MS,
  UNFINISHED_CLASS_DELAY_MS,
} from '@/blocks/playground/_utils/draftDelay'
import { loadClassCatalog } from '@/blocks/playground/class-input/_utils/classes'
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
    fireEvent.click(screen.getByRole('switch'))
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
    expect(
      screen.getByRole('radiogroup', { name: 'align' })
    ).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'auto' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'start' })).not.toBeChecked()
  })

  it('parses numbers and clears them to undefined after a pause', () => {
    jest.useFakeTimers()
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
    expect(input).toHaveValue(4)
    expect(onChange).not.toHaveBeenCalled()
    act(() => jest.advanceTimersByTime(DRAFT_DELAY_MS))
    expect(onChange).toHaveBeenLastCalledWith(4)
    fireEvent.change(input, { target: { value: '' } })
    act(() => jest.advanceTimersByTime(DRAFT_DELAY_MS))
    expect(onChange).toHaveBeenLastCalledWith(undefined)
    jest.useRealTimers()
  })

  it('shows typed text right away, sends it once and follows resets', () => {
    jest.useFakeTimers()
    const onChange = jest.fn()
    const { container, rerender } = render(
      <PropControl
        name="title"
        kind="text"
        argType={{}}
        value="Hi"
        onChange={onChange}
      />
    )
    const input = container.querySelector('input') as HTMLInputElement
    fireEvent.change(input, { target: { value: 'Hi t' } })
    fireEvent.change(input, { target: { value: 'Hi th' } })
    fireEvent.change(input, { target: { value: 'Hi there' } })
    expect(input).toHaveValue('Hi there')
    act(() => jest.advanceTimersByTime(DRAFT_DELAY_MS))
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('Hi there')

    rerender(
      <PropControl
        name="title"
        kind="text"
        argType={{}}
        value="Hi there"
        onChange={onChange}
      />
    )
    expect(input).toHaveValue('Hi there')

    rerender(
      <PropControl
        name="title"
        kind="text"
        argType={{}}
        value="Hi"
        onChange={onChange}
      />
    )
    expect(input).toHaveValue('Hi')
    jest.useRealTimers()
  })

  it('keeps newer typing when an older value comes back late', () => {
    jest.useFakeTimers()
    const onChange = jest.fn()
    const renderTitle = (value: string) => (
      <PropControl
        name="title"
        kind="text"
        argType={{}}
        value={value}
        onChange={onChange}
      />
    )
    const { container, rerender } = render(renderTitle(''))
    const input = container.querySelector('input') as HTMLInputElement
    fireEvent.change(input, { target: { value: 'p-2' } })
    act(() => jest.advanceTimersByTime(DRAFT_DELAY_MS))
    fireEvent.change(input, { target: { value: 'p-2 bg-ds' } })
    act(() => jest.advanceTimersByTime(DRAFT_DELAY_MS))
    fireEvent.change(input, { target: { value: 'p-2 bg-ds-br' } })

    rerender(renderTitle('p-2'))
    expect(input).toHaveValue('p-2 bg-ds-br')

    rerender(renderTitle('p-2 bg-ds'))
    expect(input).toHaveValue('p-2 bg-ds-br')

    rerender(renderTitle(''))
    expect(input).toHaveValue('')
    jest.useRealTimers()
  })

  it('sends pending text on blur', () => {
    const onChange = jest.fn()
    const { container } = render(
      <PropControl
        name="title"
        kind="text"
        argType={{}}
        value=""
        onChange={onChange}
      />
    )
    const input = container.querySelector('input') as HTMLInputElement
    fireEvent.change(input, { target: { value: 'Saved' } })
    fireEvent.blur(input)
    expect(onChange).toHaveBeenCalledWith('Saved')
  })

  it('falls back to JSON when the shape is unknown', () => {
    const onChange = jest.fn()
    render(
      <PropControl
        name="data"
        kind="json"
        argType={{ table: { type: { summary: 'Partial<Options>' } } }}
        value={undefined}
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

  describe('class text', () => {
    beforeAll(async () => {
      await loadClassCatalog()
    })

    const renderClassName = (onChange: jest.Mock) =>
      render(
        <PropControl
          name="className"
          kind="text"
          argType={{}}
          value=""
          onChange={onChange}
        />
      )

    it('sends a finished class after the short pause', () => {
      jest.useFakeTimers()
      const onChange = jest.fn()
      renderClassName(onChange)
      const input = screen.getByRole('combobox')
      fireEvent.change(input, { target: { value: 'p-2' } })
      act(() => jest.advanceTimersByTime(DRAFT_DELAY_MS))
      expect(onChange).toHaveBeenLastCalledWith('p-2')
      jest.useRealTimers()
    })

    it('waits longer while a class is still being typed', () => {
      jest.useFakeTimers()
      const onChange = jest.fn()
      renderClassName(onChange)
      const input = screen.getByRole('combobox')
      fireEvent.change(input, { target: { value: 'p-2 bg-re' } })
      act(() => jest.advanceTimersByTime(DRAFT_DELAY_MS))
      expect(onChange).not.toHaveBeenCalled()
      act(() =>
        jest.advanceTimersByTime(UNFINISHED_CLASS_DELAY_MS - DRAFT_DELAY_MS)
      )
      expect(onChange).toHaveBeenLastCalledWith('p-2 bg-re')
      jest.useRealTimers()
    })

    it('sends an unfinished class right away on blur', () => {
      const onChange = jest.fn()
      renderClassName(onChange)
      const input = screen.getByRole('combobox')
      fireEvent.change(input, { target: { value: 'my-card' } })
      fireEvent.blur(input)
      expect(onChange).toHaveBeenLastCalledWith('my-card')
    })
  })
})
