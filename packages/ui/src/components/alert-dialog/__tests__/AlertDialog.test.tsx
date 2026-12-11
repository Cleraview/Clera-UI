import { fireEvent, render, screen } from '@testing-library/react'
import AlertDialog, { BaseAlertDialog } from '../AlertDialog'

describe('components/AlertDialog', () => {
  it('blurs the overlay by default', () => {
    render(
      <BaseAlertDialog
        open
        onOpenChange={jest.fn()}
        title="Title"
        description="Details"
      />
    )
    expect(screen.getByTestId('alert-dialog-overlay')).toHaveClass(
      'backdrop-blur-ds-overlay'
    )
  })

  it('passes blur through the confirm wrapper', () => {
    render(
      <AlertDialog
        title="Delete?"
        message="This cannot be undone."
        onOk={jest.fn()}
        blur={false}
      />
    )
    fireEvent.click(screen.getByRole('button', { name: 'Open Dialog' }))
    expect(screen.getByTestId('alert-dialog-overlay')).not.toHaveClass(
      'backdrop-blur-ds-overlay'
    )
  })
})
