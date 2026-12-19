import { render } from '@testing-library/react'
import { Bubble } from '@/components/bubble'
import { axe } from '@/test-utils/axe'

describe('components/bubble accessibility', () => {
  it('has no violations for a message bubble', async () => {
    const { container } = render(
      <Bubble name="Dana" time="9:41">
        Your invoice is ready
      </Bubble>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
