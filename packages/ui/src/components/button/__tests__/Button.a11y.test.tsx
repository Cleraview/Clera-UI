import { render } from '@testing-library/react'
import { FiDownload } from 'react-icons/fi'
import { Button } from '@/components/button'
import { axe } from '@/test-utils/axe'

describe('components/button accessibility', () => {
  it('has no violations for a text button', async () => {
    const { container } = render(<Button>Export</Button>)
    expect(await axe(container)).toHaveNoViolations()
  })
  it('has no violations for an icon only button with a name', async () => {
    const { container } = render(
      <Button icon={<FiDownload aria-hidden />} aria-label="Download invoice" />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
