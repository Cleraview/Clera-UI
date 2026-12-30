import { render, screen } from '@testing-library/react'
import { DeviceBezel } from '@/blocks/playground/stage/DeviceBezel'

describe('blocks/playground/DeviceBezel', () => {
  it('keeps the same wrapper without decorations when there is no frame', () => {
    render(
      <DeviceBezel frame="none" isLandscape={false}>
        <div data-testid="screen" />
      </DeviceBezel>
    )
    const bezel = screen.getByTestId('device-bezel')
    expect(bezel).toHaveAttribute('data-device-frame', 'none')
    expect(bezel).toHaveClass('contents')
    expect(bezel.firstElementChild).toBe(screen.getByTestId('screen'))
  })

  it('wraps the screen in a device frame with hidden decorations', () => {
    render(
      <DeviceBezel frame="phone" isLandscape>
        <div data-testid="screen" />
      </DeviceBezel>
    )
    const bezel = screen.getByTestId('device-bezel')
    expect(bezel).toHaveAttribute('data-device-frame', 'phone')
    expect(bezel.firstElementChild).toHaveAttribute('aria-hidden', 'true')
    expect(bezel).toContainElement(screen.getByTestId('screen'))
  })
})
