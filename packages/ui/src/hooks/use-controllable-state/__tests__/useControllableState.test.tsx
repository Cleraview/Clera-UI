import { act, renderHook } from '@testing-library/react'
import { useControllableState } from '..'

describe('hooks/useControllableState', () => {
  it('keeps its own state when uncontrolled and reports changes', () => {
    const onChange = jest.fn()
    const { result } = renderHook(() =>
      useControllableState({ defaultValue: 1, onChange })
    )
    expect(result.current[0]).toBe(1)
    expect(result.current[2]).toBe(false)
    act(() => result.current[1](2))
    expect(result.current[0]).toBe(2)
    expect(onChange).toHaveBeenCalledWith(2)
  })

  it('follows the value prop when controlled', () => {
    const onChange = jest.fn()
    const { result, rerender } = renderHook(
      ({ value }) => useControllableState({ value, defaultValue: 0, onChange }),
      { initialProps: { value: 5 } }
    )
    act(() => result.current[1](6))
    expect(result.current[0]).toBe(5)
    expect(onChange).toHaveBeenCalledWith(6)
    rerender({ value: 6 })
    expect(result.current[0]).toBe(6)
    expect(result.current[2]).toBe(true)
  })

  it('applies updaters to the latest value', () => {
    const { result } = renderHook(() =>
      useControllableState({ defaultValue: 0 })
    )
    act(() => {
      result.current[1](value => value + 1)
      result.current[1](value => value + 1)
    })
    expect(result.current[0]).toBe(2)
  })

  it('skips onChange when the value does not change', () => {
    const onChange = jest.fn()
    const { result } = renderHook(() =>
      useControllableState({ defaultValue: 'a', onChange })
    )
    act(() => result.current[1]('a'))
    expect(onChange).not.toHaveBeenCalled()
  })

  it('passes extra details to onChange', () => {
    const onChange = jest.fn()
    const { result } = renderHook(() =>
      useControllableState<number, [string]>({ defaultValue: 0, onChange })
    )
    act(() => result.current[1](1, 'click'))
    expect(onChange).toHaveBeenCalledWith(1, 'click')
  })
})
