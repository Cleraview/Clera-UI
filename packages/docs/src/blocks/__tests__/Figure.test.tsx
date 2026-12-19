import { render, screen } from '@testing-library/react'
import { Figure } from '../Figure'

describe('Figure', () => {
  it('renders the image with its alt text and caption', () => {
    render(<Figure src="/assets/a.png" alt="A card" caption="One card." />)
    expect(screen.getByRole('img', { name: 'A card' })).toHaveAttribute(
      'src',
      '/assets/a.png'
    )
    expect(screen.getByRole('figure')).toHaveTextContent('One card.')
  })

  it('leaves out the caption when none is given', () => {
    const { container } = render(<Figure src="/a.png" alt="A card" />)
    expect(container.querySelector('figcaption')).toBeNull()
  })
})
