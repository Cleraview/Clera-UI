import { render, screen } from '@testing-library/react'
import { RotatingText } from '@/components/animate'
import { axe } from '@/test-utils/axe'

describe('components/RotatingText accessibility', () => {
  it('names a heading with one stable phrase', async () => {
    const { container } = render(
      <h1>
        Ship it <RotatingText words={['fast.', 'themed.', 'accessible.']} />
      </h1>
    )
    expect(
      screen.getByRole('heading', { name: 'Ship it accessible.' })
    ).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('names a heading from phrase items', async () => {
    const { container } = render(
      <h1>
        <RotatingText
          words={[
            <>
              Ship it <strong>fast.</strong>
            </>,
            <>
              Ship it <strong>accessible.</strong>
            </>,
          ]}
        />
      </h1>
    )
    expect(
      screen.getByRole('heading', { name: 'Ship it accessible.' })
    ).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
})
