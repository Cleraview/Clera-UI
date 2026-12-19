import { render } from '@testing-library/react'
import { TagInput } from '@/components/form/tag-input'
import { axe } from '@/test-utils/axe'

describe('components/form/tag-input accessibility', () => {
  it('has no violations for a labeled tag input', async () => {
    const { container } = render(<TagInput label="Topics" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
