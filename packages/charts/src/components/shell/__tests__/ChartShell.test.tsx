import React, { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import { ChartShell } from '../ChartShell'

describe('ChartShell', () => {
  it('renders an accessible chart wrapper with the given label and test id', () => {
    render(
      <ChartShell
        label="Sample chart"
        testId="sample-chart"
        containerRef={createRef<HTMLDivElement>()}
      />
    )
    const root = screen.getByTestId('sample-chart')
    expect(root).toHaveAttribute('role', 'img')
    expect(root).toHaveAttribute('aria-label', 'Sample chart')
  })

  it('converts a numeric height to pixels and keeps string heights', () => {
    const { rerender } = render(
      <ChartShell
        label="c"
        testId="c"
        containerRef={createRef<HTMLDivElement>()}
        height={240}
      />
    )
    expect(screen.getByTestId('c')).toHaveStyle({ height: '240px' })
    rerender(
      <ChartShell
        label="c"
        testId="c"
        containerRef={createRef<HTMLDivElement>()}
        height="50vh"
      />
    )
    expect(screen.getByTestId('c')).toHaveStyle({ height: '50vh' })
  })

  it('merges className and style onto the wrapper', () => {
    render(
      <ChartShell
        label="c"
        testId="c"
        containerRef={createRef<HTMLDivElement>()}
        className="extra"
        style={{ opacity: 0.5 }}
      />
    )
    const root = screen.getByTestId('c')
    expect(root).toHaveClass('w-full', 'extra')
    expect(root).toHaveStyle({ opacity: '0.5', position: 'relative' })
  })

  it('attaches the container ref to the inner chart surface', () => {
    const ref = createRef<HTMLDivElement>()
    render(<ChartShell label="c" testId="c" containerRef={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(screen.getByTestId('c')).toContainElement(ref.current)
  })
})
