import { render, screen } from '@testing-library/react'
import { Anatomy } from '@/blocks/anatomy'

const PARTS = [
  { slot: 'count', description: 'How many are selected' },
  { slot: 'missing', description: 'Not in the picture' },
]

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
})

const renderAnatomy = () =>
  render(
    <Anatomy parts={PARTS} caption="The bar">
      <span data-slot="count">2 selected</span>
    </Anatomy>
  )

describe('Anatomy', () => {
  it('lists every part with its description', () => {
    renderAnatomy()
    expect(screen.getByText('How many are selected')).toBeInTheDocument()
    expect(screen.getByText('Not in the picture')).toBeInTheDocument()
    expect(screen.getByText('The bar')).toBeInTheDocument()
  })

  it('marks only the parts it finds', () => {
    const { container } = renderAnatomy()
    expect(container.querySelector('[data-part="count"]')).toBeInTheDocument()
    expect(container.querySelector('[data-part="missing"]')).toBeNull()
  })

  it('keeps the picture out of the tab order and away from screen readers', () => {
    const { container } = renderAnatomy()
    expect(
      container.querySelector('[data-slot="count"]')?.closest('[inert]')
    ).toHaveAttribute('aria-hidden', 'true')
  })
})
