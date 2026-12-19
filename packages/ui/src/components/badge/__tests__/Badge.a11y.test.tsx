import { render } from '@testing-library/react'
import { Badge } from '@/components/badge'
import { axe } from '@/test-utils/axe'

describe('components/badge accessibility', () => {
  it('has no violations for a badge', async () => {
    const { container } = render(<Badge>New</Badge>)
    expect(await axe(container)).toHaveNoViolations()
  })
})
