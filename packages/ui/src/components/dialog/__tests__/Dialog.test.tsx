import { act, fireEvent, render, screen } from '@testing-library/react'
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

  it('shows the description under the title inside the header', () => {
    render(
      <Dialog open onOpenChange={jest.fn()} title="Title" description="Details">
        Body
      </Dialog>
    )
    const description = screen.getByText('Details')
    const header = screen.getByText('Title').parentElement?.parentElement
    expect(header).toContainElement(description)
    expect(description).not.toHaveClass('border-b')
    expect(screen.getByRole('dialog')).toHaveAccessibleDescription('Details')
  })

  it('gives the description its own border when there is no header', () => {
    render(
      <Dialog
        open
        onOpenChange={jest.fn()}
        title="Title"
        hideTitle
        showCloseButton={false}
        description="Details"
      >
        Body
      </Dialog>
    )
    expect(screen.getByText('Details')).toHaveClass('border-b', 'px-space-md')
  })

  it('keeps a hidden title as the accessible name', () => {
    render(
      <Dialog
        open
        onOpenChange={jest.fn()}
        title="Photos"
        hideTitle
        showCloseButton={false}
      >
        Body
      </Dialog>
    )
    expect(screen.getByRole('dialog', { name: 'Photos' })).toBeVisible()
    expect(screen.getByText('Photos')).toHaveClass('sr-only')
  })

  it('fills the screen with the full size and takes extra classes', () => {
    render(
      <Dialog
        open
        onOpenChange={jest.fn()}
        title="Photos"
        size="full"
        className="content-extra"
        overlayClassName="overlay-extra"
      >
        Body
      </Dialog>
    )
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveClass('w-screen', 'inset-0', 'content-extra')
    expect(dialog).not.toHaveClass('-translate-x-1/2')
    expect(screen.getByTestId('dialog-overlay')).toHaveClass('overlay-extra')
  })

  it('forwards key presses from the content', () => {
    const onKeyDown = jest.fn()
    render(
      <Dialog open onOpenChange={jest.fn()} title="Title" onKeyDown={onKeyDown}>
        Body
      </Dialog>
    )
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'ArrowRight' })
    expect(onKeyDown).toHaveBeenCalled()
  })

  it('stays open when a toast is clicked', async () => {
    const onOpenChange = jest.fn()
    render(
      <>
        <ol data-sonner-toaster="">
          <li>
            <button type="button">Dismiss toast</button>
          </li>
        </ol>
        <Dialog open onOpenChange={onOpenChange} title="Title">
          Body
        </Dialog>
      </>
    )
    await act(() => new Promise(resolve => setTimeout(resolve, 0)))
    fireEvent.pointerDown(screen.getByText('Dismiss toast'))
    expect(onOpenChange).not.toHaveBeenCalled()
    fireEvent.pointerDown(document.body)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('takes markup in the description', () => {
    render(
      <Dialog
        open
        onOpenChange={jest.fn()}
        title="Title"
        description={<code>Partial&lt;Slots&gt;</code>}
      >
        Body
      </Dialog>
    )
    expect(screen.getByRole('dialog')).toHaveAccessibleDescription(
      'Partial<Slots>'
    )
    expect(screen.getByText('Partial<Slots>').tagName).toBe('CODE')
  })
})
