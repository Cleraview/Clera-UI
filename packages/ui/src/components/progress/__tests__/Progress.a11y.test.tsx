import { render, screen } from '@testing-library/react'
import { Progress, ProgressBorder, ProgressCircle } from '@/components/progress'
import { axe } from '@/test-utils/axe'

describe('components/progress accessibility', () => {
  it('has no violations for a progress bar', async () => {
    const { container } = render(
      <Progress value={40} aria-label="Upload progress" />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('speaks the same value the bar shows', () => {
    render(
      <Progress
        value={3}
        max={8}
        label="Steps completed"
        showValue
        formatValue={(value, max) => `${value} of ${max}`}
      />
    )
    expect(
      screen.getByRole('progressbar', { name: 'Steps completed' })
    ).toHaveAttribute('aria-valuetext', '3 of 8')
  })

  it('speaks the same value the circle shows', async () => {
    const { container } = render(
      <ProgressCircle
        value={2}
        max={5}
        label="Files"
        showValue
        formatValue={(value, max) => `${value}/${max}`}
      />
    )
    expect(screen.getByRole('progressbar', { name: 'Files' })).toHaveAttribute(
      'aria-valuetext',
      '2/5'
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('keeps interactive content outside the border progress bar', async () => {
    const { container } = render(
      <ProgressBorder value={30} aria-label="Export progress">
        <button type="button">Export</button>
      </ProgressBorder>
    )
    const bar = screen.getByRole('progressbar', { name: 'Export progress' })
    const button = screen.getByRole('button', { name: 'Export' })
    expect(bar).not.toContainElement(button)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('passes className to the wrapper and aria props to the bar', () => {
    render(
      <ProgressBorder value={30} aria-label="Export progress" className="w-40">
        <span>Card</span>
      </ProgressBorder>
    )
    expect(screen.getByTestId('progress-border')).toHaveClass('w-40')
    expect(
      screen.getByRole('progressbar', { name: 'Export progress' })
    ).not.toHaveClass('w-40')
  })
})
