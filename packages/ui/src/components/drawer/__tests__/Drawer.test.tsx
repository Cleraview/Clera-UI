import { act, render, screen } from '@testing-library/react'
import Drawer from '..'

describe('components/Drawer', () => {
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
})
