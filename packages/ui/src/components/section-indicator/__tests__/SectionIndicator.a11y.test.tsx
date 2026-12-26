import { render, screen } from '@testing-library/react'
import { SectionIndicator } from '@/components/section-indicator'
import { axe } from '@/test-utils/axe'

describe('components/SectionIndicator accessibility', () => {
  it('stays out of the accessibility tree next to named sections', async () => {
    const { container } = render(
      <main>
        <section id="intro" aria-labelledby="intro-title">
          <h2 id="intro-title">Intro</h2>
        </section>
        <section id="pricing" aria-labelledby="pricing-title">
          <h2 id="pricing-title">Pricing</h2>
        </section>
        <SectionIndicator
          sections={[{ target: 'intro' }, { target: 'pricing' }]}
        />
      </main>
    )
    expect(screen.getAllByRole('region')).toHaveLength(2)
    expect(screen.queryByTestId('section-indicator')).toHaveAttribute(
      'aria-hidden',
      'true'
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
