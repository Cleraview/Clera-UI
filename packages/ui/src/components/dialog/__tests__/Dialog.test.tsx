import { render, screen } from '@testing-library/react'
import Dialog from '..'

describe('components/Dialog', () => {
  it('blurs the overlay by default', () => {
    render(
      <Dialog open onOpenChange={jest.fn()} title="Title" description="Details">
        Body
      </Dialog>
    )
    expect(screen.getByTestId('dialog-overlay')).toHaveClass(
      'backdrop-blur-ds-overlay'
    )
  })

  it('drops the blur when blur is off', () => {
    render(
      <Dialog
        open
        onOpenChange={jest.fn()}
        title="Title"
        description="Details"
        blur={false}
      >
        Body
      </Dialog>
    )
    expect(screen.getByTestId('dialog-overlay')).not.toHaveClass(
      'backdrop-blur-ds-overlay'
    )
  })
})
