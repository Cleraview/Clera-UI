import { render } from '@testing-library/react'
import { Toast } from '@/components/toast'
import { axe } from '@/test-utils/axe'

describe('components/toast accessibility', () => {
  it('has no violations for a toast', async () => {
    const { container } = render(
      <Toast title="Plan saved" description="Your team is now on Business." />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
