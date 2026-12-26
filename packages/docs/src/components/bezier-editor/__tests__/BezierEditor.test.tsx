import { act, fireEvent, render, screen } from '@testing-library/react'
import { BezierEditor } from '@/components/bezier-editor'
import { COMMIT_DELAY_MS } from '@/components/bezier-editor/_hooks/useDebouncedCommit'

const renderEditor = (value = 'cubic-bezier(0.2, 0, 0.8, 1)') => {
  const onValueChange = jest.fn()
  render(<BezierEditor value={value} onValueChange={onValueChange} />)
  return { onValueChange }
}

describe('BezierEditor', () => {
  afterEach(() => jest.useRealTimers())

  it('applies a CSS keyword preset', () => {
    const { onValueChange } = renderEditor()
    fireEvent.click(screen.getByRole('button', { name: 'Ease In Out' }))
    expect(onValueChange).toHaveBeenCalledWith('ease-in-out')
  })

  it('marks the preset that matches the value', () => {
    renderEditor('ease-out')
    expect(screen.getByRole('button', { name: 'Ease Out' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  })

  it('moves a handle with the keyboard and commits after a pause', () => {
    jest.useFakeTimers()
    const { onValueChange } = renderEditor()
    const start = screen.getByRole('slider', { name: 'Start handle' })
    fireEvent.keyDown(start, { key: 'ArrowRight' })
    fireEvent.keyDown(start, { key: 'ArrowUp', shiftKey: true })
    expect(start).toHaveAttribute('aria-valuetext', 'x 0.21, y 0.1')
    expect(onValueChange).not.toHaveBeenCalled()
    act(() => jest.advanceTimersByTime(COMMIT_DELAY_MS))
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenCalledWith(
      'cubic-bezier(0.21, 0.1, 0.8, 1)'
    )
  })

  it('shows the curve value in a read only field', () => {
    renderEditor('ease-in')
    const field = screen.getByLabelText('Curve value')
    expect(field).toHaveAttribute('readonly')
    expect(field).toHaveValue('cubic-bezier(0.42, 0, 1, 1)')
  })

  it('names the current preset or calls it custom', () => {
    jest.useFakeTimers()
    renderEditor('ease-out')
    expect(screen.getByText('Ease Out', { selector: 'span' })).toBeVisible()
    fireEvent.keyDown(screen.getByRole('slider', { name: 'End handle' }), {
      key: 'ArrowLeft',
    })
    expect(screen.getByText('Custom')).toBeVisible()
  })

  it('plays the curve preview', () => {
    renderEditor()
    expect(
      screen.getByRole('button', { name: 'Play curve preview' })
    ).toBeEnabled()
  })
})
