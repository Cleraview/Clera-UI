import { render, screen } from '@testing-library/react'
import { TagInput } from '@/components/form/tag-input'
import { axe } from '@test-utils/axe'

describe('components/form/tag-input accessibility', () => {
  it('has no violations for a labeled tag input', async () => {
    const { container } = render(<TagInput label="Topics" />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('keeps the name when the label is hidden', async () => {
    const { container } = render(
      <TagInput label="Topics" hideLabel placeholder="Add a topic" />
    )
    expect(screen.getByLabelText('Topics')).toHaveAttribute(
      'placeholder',
      'Add a topic'
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
