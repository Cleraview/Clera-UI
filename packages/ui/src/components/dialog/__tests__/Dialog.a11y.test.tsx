import { render } from '@testing-library/react'
import Dialog from '@/components/dialog'
import { axe } from '@/test-utils/axe'

describe('components/dialog accessibility', () => {
  it('has no violations for an open dialog', async () => {
    render(
      <Dialog
        open
        onOpenChange={jest.fn()}
        title="Change plan"
        description="Pick a new plan for this workspace."
      >
        Body
      </Dialog>
    )
    expect(await axe(document.body)).toHaveNoViolations()
  })
})
