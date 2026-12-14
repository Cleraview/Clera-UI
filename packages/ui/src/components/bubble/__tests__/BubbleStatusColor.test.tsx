import { render, screen } from '@testing-library/react'
import { Bubble } from '../Bubble'
import type { BubbleVariant } from '../Bubble'

describe('Bubble status color', () => {
  it.each<[BubbleVariant, string]>([
    ['primary', 'text-ds-selected'],
    ['light', 'text-ds-selected'],
    ['outline', 'text-ds-selected'],
    ['ghost', 'text-ds-selected'],
    ['success', 'text-ds-success'],
    ['info', 'text-ds-info'],
    ['warning', 'text-ds-warning'],
    ['destructive', 'text-ds-destructive'],
  ])('tints the read ticks of a %s bubble with %s', (variant, className) => {
    render(
      <Bubble variant={variant} time="9:36 AM" status="read">
        Hello
      </Bubble>
    )
    expect(screen.getByTestId('bubble-status')).toHaveClass(className)
  })

  it('keeps pending ticks neutral on a colored bubble', () => {
    render(
      <Bubble variant="warning" time="9:36 AM" status="delivered">
        Hello
      </Bubble>
    )
    const status = screen.getByTestId('bubble-status')
    expect(status).toHaveClass('text-ds-subtlest')
    expect(status).not.toHaveClass('text-ds-warning')
  })

  it('uses the bubble accent for ticks inside the bubble', () => {
    render(
      <Bubble
        variant="warning"
        time="9:36 AM"
        status="read"
        timePlacement="inside"
      >
        Hello
      </Bubble>
    )
    const status = screen.getByTestId('bubble-status')
    expect(status).toHaveClass('text-(--bubble-accent)')
    expect(status).not.toHaveClass('text-ds-warning')
  })
})
