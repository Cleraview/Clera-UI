import { render, screen } from '@testing-library/react'
import { Progress } from '..'
import { TRACK_FILL } from '@/components/progress/styles'

describe('components/Progress', () => {
  it('renders a determinate progressbar with aria values', () => {
    render(<Progress value={40} />)
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuenow', '40')
    expect(bar).toHaveAttribute('aria-valuemax', '100')
    expect(bar).toHaveAttribute('data-state', 'loading')
    expect(screen.getByTestId('progress-indicator')).toHaveStyle({
      transform: 'translateX(-60%)',
    })
  })

  it('is indeterminate when value is null or missing', () => {
    render(<Progress />)
    const bar = screen.getByRole('progressbar')
    expect(bar).not.toHaveAttribute('aria-valuenow')
    expect(bar).toHaveAttribute('data-state', 'indeterminate')
    expect(screen.getByTestId('progress-indicator').className).toContain(
      'animate-'
    )
  })

  it('clamps the value into range and marks completion', () => {
    const { rerender } = render(<Progress value={150} />)
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'data-state',
      'complete'
    )
    rerender(<Progress value={-20} />)
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '0'
    )
  })

  it('shows a label and formatted value', () => {
    render(<Progress value={3} max={4} label="Uploading" showValue />)
    expect(screen.getByText('Uploading')).toBeInTheDocument()
    expect(screen.getByText('75%')).toBeInTheDocument()
    expect(screen.getByRole('progressbar')).toHaveAccessibleName('Uploading')
  })

  it('supports a custom formatter and hides the value when indeterminate', () => {
    const { rerender } = render(
      <Progress
        value={2}
        max={5}
        showValue
        formatValue={(v, m) => `${v} of ${m}`}
      />
    )
    expect(screen.getByText('2 of 5')).toBeInTheDocument()
    rerender(<Progress value={null} showValue />)
    expect(screen.queryByText(/%/)).not.toBeInTheDocument()
  })

  it('falls back to 100 for an invalid max', () => {
    render(<Progress value={50} max={0} />)
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuemax',
      '100'
    )
  })

  it('applies variant and size classes', () => {
    render(<Progress value={10} variant="success" size="lg" />)
    expect(screen.getByRole('progressbar').className).toContain('h-3')
    expect(screen.getByTestId('progress-indicator').className).toContain(
      'bg-ds-success-bold'
    )
  })

  it('merges classNames into the track and indicator', () => {
    render(
      <Progress
        value={10}
        classNames={{
          track: 'h-full bg-transparent',
          indicator: 'rounded-none',
        }}
      />
    )
    const track = screen.getByRole('progressbar')
    expect(track).toHaveClass('h-full', 'bg-transparent')
    expect(track).not.toHaveClass('h-2', TRACK_FILL)
    expect(screen.getByTestId('progress-indicator')).toHaveClass('rounded-none')
  })
})
