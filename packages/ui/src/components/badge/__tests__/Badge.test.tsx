import { render, screen } from '@testing-library/react'
import { Badge } from '@/components/badge'

describe('components/Badge', () => {
  it('renders as an inline span so it can sit inside text and links', () => {
    render(
      <p>
        Chat <Badge>Coming soon</Badge>
      </p>
    )
    const badge = screen.getByText('Coming soon').parentElement!
    expect(badge.tagName).toBe('SPAN')
    expect(badge.closest('p')).toBeInTheDocument()
  })

  it.each([
    ['xs', 'h-4'],
    ['sm', 'h-5'],
    ['md', 'h-6'],
    ['lg', 'h-7'],
    ['xl', 'h-8'],
  ] as const)('gives size %s a fixed height of %s', (size, height) => {
    render(<Badge size={size}>Label</Badge>)
    const badge = screen.getByText('Label').parentElement!
    expect(badge).toHaveClass(height, 'self-center', 'shrink-0')
  })

  it('places the icon after the label when iconPosition is right', () => {
    render(
      <Badge icon={<svg data-testid="icon" />} iconPosition="right">
        Next
      </Badge>
    )
    const badge = screen.getByText('Next').parentElement!
    expect(badge).toHaveClass('flex-row-reverse')
    expect(screen.getByTestId('icon')).toBeInTheDocument()
  })
})
