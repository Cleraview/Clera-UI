import { render } from '@testing-library/react'
import { Skeleton } from '@/components/skeleton'
import { axe } from '@/test-utils/axe'

describe('components/skeleton accessibility', () => {
  it('has no violations for a skeleton', async () => {
    const { container } = render(<Skeleton className="h-4 w-32" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
