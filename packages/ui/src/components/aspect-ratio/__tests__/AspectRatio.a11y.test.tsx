import { render, screen } from '@testing-library/react'
import { AspectRatio } from '@/components/aspect-ratio'
import { axe } from '@test-utils/axe'

describe('components/aspect-ratio accessibility', () => {
  it('has no violations around an image', async () => {
    const { container } = render(
      <AspectRatio>
        <img src="/office.jpg" alt="Our office in Jakarta" />
      </AspectRatio>
    )
    expect(await axe(container)).toHaveNoViolations()
    expect(
      screen.getByRole('img', { name: 'Our office in Jakarta' })
    ).toBeInTheDocument()
  })

  it('adds no role or name of its own', () => {
    const { container } = render(<AspectRatio>Map</AspectRatio>)
    expect(container.firstElementChild).not.toHaveAttribute('role')
    expect(container.firstElementChild).not.toHaveAttribute('aria-label')
  })
})
