import { render } from '@testing-library/react'
import { Upload } from '@/components/upload'
import { axe } from '@/test-utils/axe'

describe('components/upload accessibility', () => {
  it('has no violations for an upload area', async () => {
    const { container } = render(
      <Upload maxSize={5 * 1024 * 1024} maxFiles={3} />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
