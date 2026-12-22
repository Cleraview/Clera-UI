import type React from 'react'
import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from '@testing-library/react'
import { Button } from '@/components/button'
import { useCopyToClipboard } from '..'

const writeText = jest.fn<Promise<void>, [string]>()

beforeEach(() => {
  jest.useFakeTimers()
  writeText.mockReset().mockResolvedValue(undefined)
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText },
  })
})

afterEach(() => {
  jest.useRealTimers()
})

describe('useCopyToClipboard', () => {
  it('copies the text and resets after the timeout', async () => {
    const onCopy = jest.fn()
    const { result } = renderHook(() =>
      useCopyToClipboard({ timeout: 1000, onCopy })
    )
    expect(result.current.status).toBe('idle')

    let ok = false
    await act(async () => {
      ok = await result.current.copy('pnpm add @clera/ui')
    })

    expect(ok).toBe(true)
    expect(writeText).toHaveBeenCalledWith('pnpm add @clera/ui')
    expect(onCopy).toHaveBeenCalledWith('pnpm add @clera/ui')
    expect(result.current.copied).toBe(true)

    act(() => jest.advanceTimersByTime(1000))
    expect(result.current.status).toBe('idle')
  })

  it('falls back to a selection copy when the clipboard API rejects', async () => {
    writeText.mockRejectedValue(new Error('blocked'))
    const execCommand = jest.fn().mockReturnValue(true)
    document.execCommand = execCommand
    const { result } = renderHook(() => useCopyToClipboard())

    await act(async () => {
      await result.current.copy('fallback')
    })

    expect(execCommand).toHaveBeenCalledWith('copy')
    expect(result.current.copied).toBe(true)
    expect(document.querySelector('textarea')).toBeNull()
  })

  it('reports a failure when no copy method works', async () => {
    writeText.mockRejectedValue(new Error('blocked'))
    document.execCommand = jest.fn().mockReturnValue(false)
    const onError = jest.fn()
    const { result } = renderHook(() => useCopyToClipboard({ onError }))

    let ok = true
    await act(async () => {
      ok = await result.current.copy('nope')
    })

    expect(ok).toBe(false)
    expect(result.current.status).toBe('error')
    expect(result.current.failed).toBe(true)
    expect(onError).toHaveBeenCalledWith('nope')
  })

  it('keeps the status when the timeout is 0 until reset', async () => {
    const { result } = renderHook(() => useCopyToClipboard({ timeout: 0 }))
    await act(async () => {
      await result.current.copy('stay')
    })
    act(() => jest.advanceTimersByTime(10000))
    expect(result.current.copied).toBe(true)

    act(() => result.current.reset())
    expect(result.current.status).toBe('idle')
  })

  it('clears the timer on unmount', async () => {
    const { result, unmount } = renderHook(() => useCopyToClipboard())
    await act(async () => {
      await result.current.copy('bye')
    })
    const clear = jest.spyOn(global, 'clearTimeout')
    unmount()
    expect(clear).toHaveBeenCalled()
    clear.mockRestore()
  })
})

const announcer = () =>
  document.querySelector<HTMLElement>('[data-clera-announcer]')

describe('useCopyToClipboard announcements', () => {
  it('announces the copied label in the shared status region', async () => {
    const { result } = renderHook(() =>
      useCopyToClipboard({ copiedLabel: 'Command copied' })
    )
    expect(announcer()).toHaveAttribute('role', 'status')

    await act(async () => {
      await result.current.copy('x')
    })
    expect(announcer()).toHaveTextContent('Command copied')
  })

  it('announces the error label when the copy fails', async () => {
    writeText.mockRejectedValue(new Error('blocked'))
    document.execCommand = jest.fn().mockReturnValue(false)
    const { result } = renderHook(() =>
      useCopyToClipboard({ errorLabel: 'Could not copy' })
    )
    await act(async () => {
      await result.current.copy('x')
    })
    expect(announcer()).toHaveTextContent('Could not copy')
  })
})

describe('useCopyToClipboard getButtonProps', () => {
  const Copy = ({
    value,
    onClick,
    icon,
  }: {
    value: string | (() => string)
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
    icon?: boolean
  }) => {
    const copy = useCopyToClipboard()
    return (
      <Button
        aria-label="Copy install command"
        {...copy.getButtonProps({ value, onClick, icon })}
      />
    )
  }

  const click = async () => {
    await act(async () => {
      fireEvent.click(
        screen.getByRole('button', { name: 'Copy install command' })
      )
    })
  }

  it('spreads onto Button and copies on click', async () => {
    render(<Copy value="pnpm add @clera/ui" />)
    const button = screen.getByRole('button', { name: 'Copy install command' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('data-status', 'idle')
    expect(button.querySelector('svg')).toBeInTheDocument()

    await click()

    expect(writeText).toHaveBeenCalledWith('pnpm add @clera/ui')
    expect(button).toHaveAttribute('data-status', 'copied')
    expect(button).toHaveAccessibleName('Copy install command')
    expect(announcer()).toHaveTextContent('Copied')
  })

  it('reads a function value at click time', async () => {
    const read = jest.fn(() => 'latest')
    render(<Copy value={read} />)
    expect(read).not.toHaveBeenCalled()
    await click()
    expect(writeText).toHaveBeenCalledWith('latest')
  })

  it('runs onClick first and skips the copy when it prevents the default', async () => {
    const onClick = jest.fn((event: React.MouseEvent) => event.preventDefault())
    render(<Copy value="x" onClick={onClick} />)
    await click()
    expect(onClick).toHaveBeenCalled()
    expect(writeText).not.toHaveBeenCalled()
  })

  it('leaves the icon out when asked', () => {
    render(<Copy value="x" icon={false} />)
    expect(
      screen
        .queryByRole('button', { name: 'Copy install command' })
        .querySelector('svg')
    ).toBeNull()
  })
})
