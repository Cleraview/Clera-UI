import { render } from '@testing-library/react'
import { Avatar } from '@/components/avatar'
import { axe } from '@/test-utils/axe'

describe('components/avatar accessibility', () => {
  it('has no violations for an initials avatar', async () => {
    const { container } = render(<Avatar name="Dana Lee" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
