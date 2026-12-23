import { act, render, screen } from '@testing-library/react'
import Drawer from '..'

describe('components/Drawer', () => {
  it('starts below an offset so a sticky header stays visible', () => {
    render(
      <Drawer open onClose={jest.fn()} offset={64}>
        Body
      </Drawer>
    )
    expect(screen.getByTestId('drawer-overlay').parentElement).toHaveStyle({
      top: '64px',
    })
  })

  it('slides with the given duration and easing', () => {
    render(
      <Drawer
        open
        onClose={jest.fn()}
        duration={500}
        easing="cubic-bezier(0.22, 1, 0.36, 1)"
      >
        Body
      </Drawer>
    )
    expect(screen.getByRole('dialog').style.transition).toBe(
      'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)'
    )
  })

  it('blurs the overlay by default and tints it with overlayOpacity', () => {
    render(
      <Drawer open onClose={jest.fn()} overlayOpacity={0.3}>
        Body
      </Drawer>
    )
    const overlay = screen.getByTestId('drawer-overlay')
    expect(overlay).toHaveClass('backdrop-blur-ds-overlay')
    expect(overlay.firstElementChild).toHaveStyle({ opacity: '0.3' })
  })

  it('drops the blur when blur is off', () => {
    render(
      <Drawer open onClose={jest.fn()} blur={false}>
        Body
      </Drawer>
    )
    expect(screen.getByTestId('drawer-overlay')).not.toHaveClass(
      'backdrop-blur-ds-overlay'
    )
  })

  it('closes when the overlay is clicked', () => {
    const onClose = jest.fn()
    render(
      <Drawer open onClose={onClose}>
        Body
      </Drawer>
    )
    act(() => screen.getByTestId('drawer-overlay').click())
    expect(onClose).toHaveBeenCalled()
  })

  it('locks page scroll while a modal drawer is open', () => {
    const { unmount } = render(
      <Drawer open onClose={jest.fn()} title="Settings">
        Body
      </Drawer>
    )
    expect(document.body.style.overflow).toBe('hidden')
    expect(screen.getByRole('dialog', { name: 'Settings' })).toHaveAttribute(
      'aria-modal',
      'true'
    )
    unmount()
    expect(document.body.style.overflow).toBe('')
  })

  it('leaves the page usable when modal is off', () => {
    render(
      <Drawer open onClose={jest.fn()} modal={false} title="Props">
        Body
      </Drawer>
    )
    expect(screen.queryByTestId('drawer-overlay')).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
    const dialog = screen.getByRole('dialog', { name: 'Props' })
    expect(dialog).toHaveAttribute('aria-modal', 'false')
    expect(dialog).toHaveClass('pointer-events-auto')
    expect(dialog.parentElement).toHaveClass('pointer-events-none')
  })

  it('still closes on Escape when modal is off', () => {
    const onClose = jest.fn()
    render(
      <Drawer open onClose={onClose} modal={false}>
        Body
      </Drawer>
    )
    act(() => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })
    expect(onClose).toHaveBeenCalled()
  })
})
