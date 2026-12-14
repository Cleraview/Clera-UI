import { render, screen } from '@testing-library/react'
import { CodeBlock } from '../CodeBlock'

describe('CodeBlock block', () => {
  it('renders the UI code block outside the Storybook docs styles', () => {
    const { container } = render(<CodeBlock code="const a = 1" title="a.ts" />)
    expect(container.firstElementChild).toHaveClass('sb-unstyled')
    expect(
      container.querySelector('.sb-unstyled > [data-code-block]')
    ).toBeInTheDocument()
    expect(screen.getByText('a.ts')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Copy code' })).toBeVisible()
  })
})
