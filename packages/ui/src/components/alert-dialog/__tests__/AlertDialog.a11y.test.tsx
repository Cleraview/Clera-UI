import { render } from '@testing-library/react'
import { BaseAlertDialog } from '@/components/alert-dialog/AlertDialog'
import { axe } from '@/test-utils/axe'

describe('components/alert-dialog accessibility', () => {
  it('has no violations for an open alert dialog', async () => {
    render(
      <BaseAlertDialog
        open
        onOpenChange={jest.fn()}
        title="Delete workspace"
        description="This removes every report."
      />
    )
    expect(await axe(document.body)).toHaveNoViolations()
  })
})
