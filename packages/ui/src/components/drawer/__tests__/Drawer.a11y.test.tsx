import { render } from '@testing-library/react'
import Drawer from '@/components/drawer'
import { axe } from '@/test-utils/axe'

describe('components/drawer accessibility', () => {
  it('has no violations for an open drawer', async () => {
    render(
      <Drawer open onClose={jest.fn()} title="Invoice details">
        Invoice details
      </Drawer>
    )
    expect(await axe(document.body)).toHaveNoViolations()
  })
})
