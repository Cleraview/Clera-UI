import { render } from '@testing-library/react'
import { Progress } from '@/components/progress'
import { axe } from '@/test-utils/axe'

describe('components/progress accessibility', () => {
  it('has no violations for a progress bar', async () => {
    const { container } = render(
      <Progress value={40} aria-label="Upload progress" />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
