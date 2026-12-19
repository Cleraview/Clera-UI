import { render } from '@testing-library/react'
import { Attachment } from '@/components/attachment'
import { axe } from '@/test-utils/axe'

describe('components/attachment accessibility', () => {
  it('has no violations for an idle attachment', async () => {
    const { container } = render(
      <Attachment name="invoice.pdf" fileSize={2_400_000} />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
  it('has no violations for an uploading attachment', async () => {
    const { container } = render(
      <Attachment name="invoice.pdf" status="uploading" progress={30} />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
