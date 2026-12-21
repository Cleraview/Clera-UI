import React from 'react'
import { render, screen } from '@testing-library/react'
import { HOME_HREF, NotFound } from '@/components/NotFound'

describe('NotFound', () => {
  it('names the section with its heading', () => {
    render(<NotFound />)
    expect(
      screen.getByRole('region', { name: 'You’ve travelled too far' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'You’ve travelled too far',
      })
    ).toBeInTheDocument()
  })

  it('links home in the top window', () => {
    render(<NotFound />)
    const link = screen.getByRole('link', { name: 'Home' })
    expect(link).toHaveAttribute('href', HOME_HREF)
    expect(link).toHaveAttribute('target', '_top')
  })

  it('hides the illustration from assistive tech', () => {
    const { container } = render(<NotFound />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('focusable', 'false')
  })
})
