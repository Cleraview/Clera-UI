import { act, render, screen } from '@testing-library/react'
import { useRef } from 'react'
import { readScrollProgress, useScrollProgress } from '..'

describe('hooks/readScrollProgress', () => {
  it('is 0 before the element reaches the top', () => {
    expect(readScrollProgress({ top: 200, height: 3000 }, 1000)).toBe(0)
  })

  it('moves from 0 to 1 while the element scrolls past', () => {
    expect(readScrollProgress({ top: -1000, height: 3000 }, 1000)).toBe(0.5)
    expect(readScrollProgress({ top: -2000, height: 3000 }, 1000)).toBe(1)
    expect(readScrollProgress({ top: -2500, height: 3000 }, 1000)).toBe(1)
  })

  it('measures from the offset when part of the top is covered', () => {
    expect(readScrollProgress({ top: 64, height: 3000 }, 1000, 64)).toBe(0)
    expect(readScrollProgress({ top: 64 - 1032, height: 3000 }, 1000, 64)).toBe(
      0.5
    )
  })

  it('jumps straight to 1 when the element is shorter than the viewport', () => {
    expect(readScrollProgress({ top: 100, height: 400 }, 1000)).toBe(0)
    expect(readScrollProgress({ top: -10, height: 400 }, 1000)).toBe(1)
  })
})

describe('hooks/useScrollProgress', () => {
  let top = 0
  const Probe = () => {
    const ref = useRef<HTMLDivElement>(null)
    const progress = useScrollProgress(ref)
    return (
      <div
        ref={node => {
          ref.current = node
          if (node)
            node.getBoundingClientRect = () =>
              ({ top, height: 3000 }) as DOMRect
        }}
      >
        {progress.toFixed(2)}
      </div>
    )
  }

  beforeEach(() => {
    top = 0
    Object.defineProperty(window, 'innerHeight', {
      value: 1000,
      configurable: true,
    })
    jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => {
      callback(0)
      return 1
    })
  })

  afterEach(() => jest.restoreAllMocks())

  it('updates on scroll and on resize', () => {
    render(<Probe />)
    expect(screen.getByText('0.00')).toBeInTheDocument()
    top = -1000
    act(() => window.dispatchEvent(new Event('scroll')))
    expect(screen.getByText('0.50')).toBeInTheDocument()
    top = -2000
    act(() => window.dispatchEvent(new Event('resize')))
    expect(screen.getByText('1.00')).toBeInTheDocument()
  })

  it('stops listening on unmount', () => {
    const remove = jest.spyOn(window, 'removeEventListener')
    const { unmount } = render(<Probe />)
    unmount()
    expect(remove).toHaveBeenCalledWith('scroll', expect.any(Function))
    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function))
  })
})
