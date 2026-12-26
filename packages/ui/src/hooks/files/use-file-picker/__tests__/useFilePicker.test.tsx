import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from '@testing-library/react'
import { useFilePicker, type UseFilePickerOptions } from '..'

const makeFile = (name: string, type = '', size = 100) => {
  const file = new File(['x'], name, { type })
  Object.defineProperty(file, 'size', { value: size })
  return file
}

const Picker = (options: UseFilePickerOptions) => {
  const picker = useFilePicker(options)
  return (
    <>
      <button type="button" onClick={picker.open}>
        Attach
      </button>
      <input data-testid="picker-input" {...picker.inputProps} />
      <output>{picker.rejections.map(r => r.reason).join(',')}</output>
    </>
  )
}

describe('hooks/useFilePicker', () => {
  it('opens the native dialog from any trigger', () => {
    render(<Picker />)
    const input = screen.getByTestId('picker-input') as HTMLInputElement
    const click = jest.spyOn(input, 'click')
    fireEvent.click(screen.getByRole('button', { name: 'Attach' }))
    expect(click).toHaveBeenCalledTimes(1)
    expect(input).toHaveAttribute('type', 'file')
    expect(input).not.toBeVisible()
  })

  it('checks picked files and resets the input', () => {
    const onFilesAdded = jest.fn()
    const onFilesRejected = jest.fn()
    render(
      <Picker
        accept="image/*"
        maxSize={500}
        onFilesAdded={onFilesAdded}
        onFilesRejected={onFilesRejected}
      />
    )
    const good = makeFile('a.png', 'image/png')
    const big = makeFile('b.png', 'image/png', 900)
    const wrong = makeFile('c.pdf', 'application/pdf')
    const input = screen.getByTestId('picker-input')
    fireEvent.change(input, { target: { files: [good, big, wrong] } })
    expect(onFilesAdded).toHaveBeenCalledWith([good])
    expect(onFilesRejected).toHaveBeenCalledWith([
      { file: big, reason: 'size' },
      { file: wrong, reason: 'type' },
    ])
    expect(screen.getByRole('status')).toHaveTextContent('size,type')
    expect(input).toHaveValue('')
  })

  it('takes files from other sources and counts current files', () => {
    const onFilesAdded = jest.fn()
    const { result } = renderHook(() =>
      useFilePicker({ maxFiles: 2, currentCount: 1, onFilesAdded })
    )
    const [a, b] = [makeFile('a.txt'), makeFile('b.txt')]
    act(() => result.current.addFiles([a, b]))
    expect(onFilesAdded).toHaveBeenCalledWith([a])
    expect(result.current.rejections).toEqual([{ file: b, reason: 'count' }])
    act(() => result.current.clearRejections())
    expect(result.current.rejections).toEqual([])
  })

  it('does nothing while disabled', () => {
    const onFilesAdded = jest.fn()
    const { result } = renderHook(() =>
      useFilePicker({ disabled: true, onFilesAdded })
    )
    act(() => {
      result.current.open()
      result.current.addFiles([makeFile('a.txt')])
    })
    expect(onFilesAdded).not.toHaveBeenCalled()
  })
})
